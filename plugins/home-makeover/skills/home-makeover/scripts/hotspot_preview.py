#!/usr/bin/env python3
"""把商品热点（光点和范围框）画到效果图上，生成一张预览图，用来核对位置。

可交互报告里，商品热点的位置（x、y，占图宽高的百分比）是看图估出来的。估完先跑这个脚本，
用 Read 工具看生成的 PNG：
- 蓝色实线（poly，可选）要沿着那件东西的轮廓走。
- 虚线框（box）要贴着那件东西的外轮廓，把它整个框住，又不要多框进太多别的东西——用户点开时，框里发光、框外压暗。
- 编号点要落在那件东西的主体上（不是边缘、不是旁边的物件）。
对不上就改 box / x / y 再跑，直到全部对上。

用法：
    python3 hotspot_preview.py page.html -o check.png                 # 读页面里所有 dm-data 数据块
    python3 hotspot_preview.py page.html --room bedroom -o check.png  # 多房间时只看一间
    python3 hotspot_preview.py data.json -o check.png                 # 也可以直接给 JSON
有 looks（切换标签）时，每个方案各出一张：check-1.png、check-2.png……，按 looks 的顺序。
效果图路径按数据里的 "render" 相对于页面 / JSON 所在文件夹解析。
只用标准库；生成 SVG 后在 macOS 上用 qlmanage 转成 PNG（其他系统只输出 SVG，用浏览器打开看）。
"""
import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from xml.sax.saxutils import escape as xml_escape


def blocks(path, room):
    text = open(path, encoding="utf-8").read()
    if path.endswith(".json"):
        return [json.loads(text)]
    out = []
    for attrs, body in re.findall(r'<script([^>]*type="application/json"[^>]*)>(.*?)</script>', text, re.S):
        if 'dm-data' not in attrs:
            continue
        m = re.search(r'data-room="([^"]*)"', attrs)
        if room and (not m or m.group(1) != room):
            continue
        out.append(json.loads(body))
    return out


def expand_looks(d):
    """有 looks（多方案 / 多款商品切换）时，每个方案展开成一份：自己的效果图 + 自己的商品，逐张核对。
    合并规则和 hotspots.js 一致：写了 items 用 items；否则用顶层 items，按 remove / swap / add 改。"""
    looks = d.get("looks") or []
    if not looks:
        return [d]
    out = []
    for lk in looks:
        if lk.get("items") is not None:
            items = lk["items"]
        else:
            items = [dict(it) for it in d.get("items", []) if it.get("id") not in (lk.get("remove") or [])]
            for it in items:
                it.update((lk.get("swap") or {}).get(it.get("id"), {}))
            items += lk.get("add") or []
        out.append(dict(d, render=lk.get("render") or d.get("render"), items=items, label=lk.get("label", "")))
    return out


def size_of(img):
    try:
        o = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", img], capture_output=True, text=True).stdout
        v = [int(l.split(":")[1]) for l in o.splitlines() if "pixel" in l]
        return v[0], v[1]
    except Exception:
        return 1200, 900


def main():
    ap = argparse.ArgumentParser(description="把热点画到效果图上，核对位置")
    ap.add_argument("source", help="含 dm-data 的 html，或数据 JSON")
    ap.add_argument("--room", help="多房间页面时，只看这个 data-room")
    ap.add_argument("-o", "--out", default="hotspot-check.png")
    a = ap.parse_args()
    base = os.path.dirname(os.path.abspath(a.source))
    datas = [x for b in blocks(a.source, a.room) for x in expand_looks(b)]
    if not datas:
        sys.exit("没找到 dm-data 数据块")
    outs = []
    for i, d in enumerate(datas):
        img = os.path.join(base, d["render"])
        if not os.path.exists(img):
            sys.exit(f"找不到效果图：{img}")
        w, h = size_of(img)
        mime = "image/png" if img.lower().endswith(".png") else "image/jpeg"
        b64 = base64.b64encode(open(img, "rb").read()).decode()
        r = max(w, h) * 0.022
        side = max(w, h)  # qlmanage 只出正方形缩略图：画布做成正方形、图居中，转完再从中间裁回原比例
        ox, oy = (side - w) / 2, (side - h) / 2
        parts = [f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{side}" height="{side}">',
                 f'<image x="{ox}" y="{oy}" width="{w}" height="{h}" xlink:href="data:{mime};base64,{b64}"/>']
        missing = []
        for it in d.get("items", []):
            box = it.get("box")
            poly = it.get("poly")
            if poly and len(poly) > 2:
                pts = " ".join(f"{ox + x / 100 * w},{oy + y / 100 * h}" for x, y in poly)
                parts.append(f'<polygon points="{pts}" fill="rgba(120,200,255,.15)" stroke="#6cc4ff" stroke-width="{r/5}" stroke-linejoin="round"/>')
            derived = False
            if poly and len(poly) > 2 and not box:  # 只有轮廓时，范围从轮廓算（光点位置用），不再另画虚线框
                xs, ys = [p[0] for p in poly], [p[1] for p in poly]
                box = [min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys)]
                derived = True
            if box and len(box) == 4 and not derived:  # 商品范围：点开时这一圈会发光，其余压暗，所以框要贴合这件东西
                bx, by, bw, bh = ox + box[0] / 100 * w, oy + box[1] / 100 * h, box[2] / 100 * w, box[3] / 100 * h
                parts.append(f'<rect x="{bx}" y="{by}" width="{bw}" height="{bh}" rx="{r/3}" fill="rgba(255,190,120,.12)" '
                             f'stroke="#ffb46a" stroke-width="{r/6}" stroke-dasharray="{r/1.5},{r/3}"/>')
            if it.get("x") is None or it.get("y") is None:
                if not box:
                    missing.append(it["id"])
                    continue
                it = dict(it, x=box[0] + box[2] / 2, y=box[1] + box[3] / 2)
            cx, cy = ox + it["x"] / 100 * w, oy + it["y"] / 100 * h
            parts.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#b0683a" stroke="#fff" stroke-width="{r/5}"/>')
            parts.append(f'<text x="{cx}" y="{cy + r*0.38}" font-size="{r*1.05}" font-family="Helvetica" font-weight="700" '
                         f'text-anchor="middle" fill="#fff">{xml_escape(str(it["id"]))}</text>')
            parts.append(f'<text x="{cx + r*1.3}" y="{cy + r*0.35}" font-size="{r*0.9}" font-family="PingFang SC, Helvetica" '
                         f'fill="#fff" stroke="#000" stroke-width="{r/9}" paint-order="stroke">{xml_escape((it.get("short") or it.get("name", ""))[:16])}</text>')
        parts.append("</svg>")
        out = a.out if len(datas) == 1 else re.sub(r"(\.\w+)$", f"-{i+1}\\1", a.out)
        svg_path = os.path.splitext(out)[0] + ".svg"
        open(svg_path, "w", encoding="utf-8").write("\n".join(parts))
        if shutil.which("qlmanage") and out.lower().endswith(".png"):
            tmp = tempfile.mkdtemp()
            subprocess.run(["qlmanage", "-t", "-s", str(max(w, h)), "-o", tmp, svg_path], capture_output=True)
            produced = os.path.join(tmp, os.path.basename(svg_path) + ".png")
            if os.path.exists(produced):
                shutil.move(produced, out)
                os.remove(svg_path)
                subprocess.run(["sips", "-c", str(h), str(w), out], capture_output=True)
            else:
                out = svg_path
        else:
            out = svg_path
        outs.append(out)
        print(f"已生成：{out}" + (f" [{d['label']}]" if d.get("label") else "") + (f"（图里没有位置的：{', '.join(missing)}）" if missing else ""))


if __name__ == "__main__":
    main()
