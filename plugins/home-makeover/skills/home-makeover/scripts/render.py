#!/usr/bin/env python3
"""用用户自己的 API key，基于房间照片生成效果图（图生图 / 局部改图）。

只用 Python 标准库；在 macOS 上会用自带的 sips 把过大的照片或 HEIC 转成 JPG。

用法：
    python3 render.py --image room.jpg --prompt-file prompt.txt --out render.jpg
    python3 render.py --image room.jpg --ref sofa.jpg --prompt "..." --out render.jpg
    python3 render.py --image render.jpg --prompt "Make the rug smaller ..." --out render2.jpg   # 在上一张基础上继续改

选哪家（--provider，默认 auto：按下面的顺序找到哪个 key 用哪个）：
    openrouter  环境变量 OPENROUTER_API_KEY   默认模型 google/gemini-3.1-flash-image-preview
    gemini      环境变量 GEMINI_API_KEY 或 GOOGLE_API_KEY   默认模型 gemini-3.1-flash-image-preview
    openai      环境变量 OPENAI_API_KEY       默认模型 gpt-image-1
    fal         环境变量 FAL_KEY              默认模型 fal-ai/flux-pro/kontext（擅长保留结构改图；只吃一张图，--ref 会被忽略）
    custom      任何兼容 OpenAI 图像编辑接口（/v1/images/edits）的服务，国内很多服务都兼容：
                HOME_MAKEOVER_IMAGE_BASE_URL（例如 https://api.example.com/v1）、HOME_MAKEOVER_IMAGE_KEY、HOME_MAKEOVER_IMAGE_MODEL
--model 可以换成同一家的其他图像模型。需要代理时设置 HTTPS_PROXY，urllib 会自动使用。
以上环境变量也都可以写进 ~/.config/home-makeover/keys.env（每行 NAME=VALUE），代理同理。

--ref 可以给多次：要放进画面的具体商品 / 物品图（白底图最好）。第一张 --image 永远是房间照片。
--dry-run 只打印将要发送的内容（不含图片数据），不调用接口、不花钱。
--check 只检查有没有可用的 key（环境变量，或 ~/.config/home-makeover/keys.env），不打印 key 本身。

退出码：0 成功；2 没有可用的 key；1 其他错误（错误信息打印在 stderr）。
"""
import argparse
import base64
import json
import mimetypes
import os
import shutil
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
import uuid

MAX_BYTES = 3_500_000
LONG_EDGE = 1600
TIMEOUT = 180

DEFAULT_MODELS = {
    "openrouter": "google/gemini-3.1-flash-image-preview",
    "gemini": "gemini-3.1-flash-image-preview",
    "openai": "gpt-image-1",
    "fal": "fal-ai/flux-pro/kontext",
    "custom": None,
}
KEYS = {
    "openrouter": ["OPENROUTER_API_KEY"],
    "gemini": ["GEMINI_API_KEY", "GOOGLE_API_KEY"],
    "openai": ["OPENAI_API_KEY"],
    "fal": ["FAL_KEY"],
    "custom": ["HOME_MAKEOVER_IMAGE_KEY", "DECORMAKE_IMAGE_KEY"],
}


def setting(name):
    """读设置：先环境变量，再 keys.env。旧名字 DECORMAKE_* 也认（改名前写的配置继续能用）。"""
    old = name.replace("HOME_MAKEOVER_", "DECORMAKE_")
    fk = file_keys()
    return os.environ.get(name) or fk.get(name) or os.environ.get(old) or fk.get(old)


def die(msg, code=1):
    print(msg, file=sys.stderr)
    sys.exit(code)


KEY_FILE = os.path.expanduser("~/.config/home-makeover/keys.env")
OLD_KEY_FILE = os.path.expanduser("~/.config/decormake/keys.env")  # 改名前的位置，继续兼容


def file_keys():
    """环境变量里没有时，再读 ~/.config/home-makeover/keys.env（每行 NAME=VALUE；旧位置 ~/.config/decormake/ 也读），
    这样即使某个会话的 shell 没加载 ~/.zshrc 也能找到 key。"""
    found = {}
    for path in (OLD_KEY_FILE, KEY_FILE):  # 新文件后读，同名时以新文件为准
        try:
            for line in open(path, encoding="utf-8"):
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, v = line.split("=", 1)
                    found[k.strip().removeprefix("export ").strip()] = v.strip().strip('"').strip("'")
        except OSError:
            pass
    return found


def find_key(provider):
    fk = None
    for name in KEYS[provider]:
        if os.environ.get(name):
            return os.environ[name]
        if fk is None:
            fk = file_keys()
        if fk.get(name):
            return fk[name]
    return None


def check():
    """只报告有没有可用的 key 和从哪里读到的，不打印 key 本身。"""
    fk = file_keys()
    any_ok = False
    for p, names in KEYS.items():
        src = next((f"环境变量 {n}" for n in names if os.environ.get(n)), None) or \
              next((f"{KEY_FILE} 里的 {n}" for n in names if fk.get(n)), None)
        print(f"{p:<11} {'可用（' + src + '）' if src else '没有'}")
        any_ok = any_ok or bool(src)
    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    print(f"代理        {'已设置' if proxy else '未设置（在国内访问通常需要 HTTPS_PROXY）'}")
    if not any_ok:
        print("\n没有可用的出图 key。设置方法：export OPENROUTER_API_KEY=... 写进 ~/.zshrc，"
              f"或写进 {KEY_FILE}（每行 NAME=VALUE）。")
    sys.exit(0 if any_ok else 2)


def pick_provider(choice):
    if choice != "auto":
        if not find_key(choice):
            die(f"没有找到 {' 或 '.join(KEYS[choice])}。请先设置环境变量。", 2)
        return choice
    for p in ("openrouter", "gemini", "openai", "fal", "custom"):
        if find_key(p):
            return p
    die("没有找到任何出图 key：请设置 OPENROUTER_API_KEY、GEMINI_API_KEY 或 OPENAI_API_KEY 之一。", 2)


def load_image(path):
    """读图；HEIC 或过大的图在 macOS 上用 sips 转成长边 1600 的 JPG。返回 (bytes, mime, (w, h) 或 None)。"""
    if not os.path.exists(path):
        die(f"找不到图片：{path}")
    ext = os.path.splitext(path)[1].lower()
    data = open(path, "rb").read()
    size = sips_size(path)
    if (ext in (".heic", ".heif") or len(data) > MAX_BYTES or (size and max(size) > 2400)) and shutil.which("sips"):
        tmp = os.path.join(tempfile.mkdtemp(), "img.jpg")
        subprocess.run(["sips", "-s", "format", "jpeg", "-Z", str(LONG_EDGE), path, "--out", tmp],
                       check=True, capture_output=True)
        data, size = open(tmp, "rb").read(), sips_size(tmp)
        return data, "image/jpeg", size
    mime = mimetypes.guess_type(path)[0] or "image/jpeg"
    return data, mime, size


def sips_size(path):
    if not shutil.which("sips"):
        return None
    try:
        out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path],
                             capture_output=True, text=True, check=True).stdout
        vals = [int(l.split(":")[1]) for l in out.splitlines() if "pixel" in l]
        return (vals[0], vals[1]) if len(vals) == 2 else None
    except Exception:
        return None


def aspect(size):
    if not size:
        return "4:3"
    r = size[0] / size[1]
    opts = {"21:9": 21 / 9, "16:9": 16 / 9, "4:3": 4 / 3, "3:2": 3 / 2, "1:1": 1,
            "2:3": 2 / 3, "3:4": 3 / 4, "9:16": 9 / 16}
    return min(opts, key=lambda k: abs(opts[k] - r))


def post(url, headers, body, content_type="application/json"):
    req = urllib.request.Request(url, data=body, method="POST",
                                 headers={**headers, "Content-Type": content_type})
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        die(f"连不上 {url.split('?')[0]}：{getattr(e, 'reason', e)}。检查网络和代理（HTTPS_PROXY）。")


def fetch(url):
    if url.startswith("data:"):
        return base64.b64decode(url.split(",", 1)[1])
    with urllib.request.urlopen(url, timeout=TIMEOUT) as r:
        return r.read()


def data_url(img):
    return f"data:{img[1]};base64,{base64.b64encode(img[0]).decode()}"


def render_openrouter(key, model, prompt, images, ar):
    base = "https://openrouter.ai/api/v1"
    headers = {"Authorization": f"Bearer {key}", "X-Title": "home-makeover-skill"}
    content = [{"type": "image_url", "image_url": {"url": data_url(i)}} for i in images]
    content.append({"type": "text", "text": prompt})
    body = json.dumps({"model": model, "modalities": ["image", "text"],
                       "image_config": {"aspect_ratio": ar},
                       "messages": [{"role": "user", "content": content}]}).encode()
    status, raw = post(f"{base}/chat/completions", headers, body)
    if status != 200:
        die(f"OpenRouter {status}: {raw[:400].decode(errors='replace')}")
    msg = json.loads(raw)["choices"][0]["message"]
    imgs = msg.get("images") or []
    if not imgs:
        die(f"OpenRouter 没有返回图片（模型可能不支持出图）。模型回复：{str(msg.get('content'))[:300]}")
    return fetch(imgs[0]["image_url"]["url"])


def render_gemini(key, model, prompt, images, ar):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    parts = [{"inline_data": {"mime_type": i[1], "data": base64.b64encode(i[0]).decode()}} for i in images]
    parts.append({"text": prompt})
    body = json.dumps({"contents": [{"parts": parts}],
                       "generationConfig": {"responseModalities": ["IMAGE", "TEXT"],
                                            "imageConfig": {"aspectRatio": ar}}}).encode()
    status, raw = post(url, {"x-goog-api-key": key}, body)
    if status != 200:
        die(f"Gemini {status}: {raw[:400].decode(errors='replace')}")
    data = json.loads(raw)
    for cand in data.get("candidates", []):
        for p in cand.get("content", {}).get("parts", []):
            inline = p.get("inline_data") or p.get("inlineData")
            if inline:
                return base64.b64decode(inline["data"])
    die(f"Gemini 没有返回图片：{json.dumps(data)[:400]}")


def render_openai(key, model, prompt, images, size, base="https://api.openai.com/v1", minimal=False):
    boundary = uuid.uuid4().hex
    out = []

    def field(name, value):
        out.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"\r\n\r\n{value}\r\n'.encode())

    field("model", model)
    field("prompt", prompt)
    w, h = size or (4, 3)
    field("size", "1536x1024" if w >= h * 1.2 else "1024x1536" if h >= w * 1.2 else "1024x1024")
    if not minimal:  # 只有 OpenAI 官方支持这两个参数；兼容服务发多余参数可能报错
        field("quality", os.environ.get("OPENAI_IMAGE_QUALITY", "high"))
        field("input_fidelity", "high")
    name = "image[]" if len(images) > 1 else "image"
    for i, (data, mime, _) in enumerate(images):
        out.append(f'--{boundary}\r\nContent-Disposition: form-data; name="{name}"; filename="{i}.jpg"\r\n'
                   f"Content-Type: {mime}\r\n\r\n".encode() + data + b"\r\n")
    out.append(f"--{boundary}--\r\n".encode())
    status, raw = post(f"{base.rstrip('/')}/images/edits", {"Authorization": f"Bearer {key}"},
                       b"".join(out), f"multipart/form-data; boundary={boundary}")
    if status != 200:
        die(f"OpenAI {status}: {raw[:400].decode(errors='replace')}")
    item = json.loads(raw)["data"][0]
    return base64.b64decode(item["b64_json"]) if item.get("b64_json") else fetch(item["url"])


def render_fal(key, model, prompt, room, ar):
    body = json.dumps({"prompt": prompt, "image_url": data_url(room), "aspect_ratio": ar,
                       "output_format": "jpeg", "num_images": 1}).encode()
    status, raw = post(f"https://fal.run/{model}", {"Authorization": f"Key {key}"}, body)
    if status != 200:
        die(f"fal {status}: {raw[:400].decode(errors='replace')}")
    data = json.loads(raw)
    if (data.get("has_nsfw_concepts") or [False])[0]:
        die("fal：结果被安全过滤拦截")
    imgs = data.get("images") or []
    if not imgs:
        die(f"fal 没有返回图片：{json.dumps(data)[:300]}")
    return fetch(imgs[0]["url"])


def main():
    ap = argparse.ArgumentParser(description="用用户自己的 key 生成效果图")
    if "--check" in sys.argv:
        check()
    ap.add_argument("--check", action="store_true", help="只检查有没有可用的出图 key，不出图")
    ap.add_argument("--image", required=True, help="房间照片（或上一张效果图，用于继续修改）")
    ap.add_argument("--ref", action="append", default=[], help="要放进画面的物品参考图，可多次")
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--prompt")
    g.add_argument("--prompt-file")
    ap.add_argument("--out", required=True)
    ap.add_argument("--provider", default="auto", choices=["auto", "openrouter", "gemini", "openai", "fal", "custom"])
    ap.add_argument("--model")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    fk = file_keys()  # 代理也可以写在 keys.env 里
    for name in ("HTTPS_PROXY", "https_proxy"):
        if fk.get(name) and not (os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")):
            os.environ["HTTPS_PROXY"] = fk[name]
    prompt = a.prompt if a.prompt else open(a.prompt_file, encoding="utf-8").read()
    room = load_image(a.image)
    images = [room] + [load_image(r) for r in a.ref]
    ar = aspect(room[2])

    if a.dry_run:
        print(json.dumps({"provider": a.provider, "model": a.model, "aspect_ratio": ar,
                          "images": [a.image] + a.ref, "room_size": room[2], "prompt": prompt},
                         ensure_ascii=False, indent=2))
        return

    provider = pick_provider(a.provider)
    model = a.model or DEFAULT_MODELS[provider] or setting("HOME_MAKEOVER_IMAGE_MODEL")
    print(f"出图中：{provider} / {model}，比例 {ar}，参考图 {len(a.ref)} 张……", file=sys.stderr)
    if provider == "openrouter":
        result = render_openrouter(find_key(provider), model, prompt, images, ar)
    elif provider == "gemini":
        result = render_gemini(find_key(provider), model, prompt, images, ar)
    elif provider == "fal":
        if a.ref:
            print("提示：fal 的 Kontext 只接受一张图，--ref 已忽略；要放具体商品请换 openrouter / gemini / openai。", file=sys.stderr)
        result = render_fal(find_key(provider), model, prompt, room, ar)
    elif provider == "custom":
        base = setting("HOME_MAKEOVER_IMAGE_BASE_URL")
        if not base or not model:
            die("custom 需要 HOME_MAKEOVER_IMAGE_BASE_URL 和 HOME_MAKEOVER_IMAGE_MODEL（或 --model）。", 2)
        result = render_openai(find_key(provider), model, prompt, images, room[2], base=base, minimal=True)
    else:
        result = render_openai(find_key(provider), model, prompt, images, room[2])

    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    with open(a.out, "wb") as f:
        f.write(result)
    print(f"已生成：{a.out}（{provider} / {model}）")


if __name__ == "__main__":
    main()
