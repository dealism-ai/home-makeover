#!/usr/bin/env python3
"""画一面墙的立面尺寸图：墙上和靠墙的东西各在什么高度、多宽、离两边多远。

平面图回答"地上放不放得下"，立面图回答"墙上怎么装"：挂画挂多高、搁板装在哪、窗帘杆离顶多少、
沙发会不会压住插座、电视中心多高。施工的人拿着它就能量、能打点。只用 Python 标准库。

用法：
    python3 elevation.py wall.json -o wall.svg
    python3 elevation.py wall.json -o wall.svg --lang en --units imperial

多语言和单位同 floorplan.py：--lang zh / en / ja / ko / es / fr / de，--units metric / imperial / both / taiwan（公分附台尺）
（或 JSON 顶层写 "lang"、"units"）。JSON 里永远用厘米。fixtures 为空时，图上会注明"插座 / 开关照片里看不到，现场确认"。

wall.json 格式（单位 cm；x 从墙的左端量起，bottom 是离地高度）：
{
  "wall": {"name": "沙发墙", "width": 330, "height": 260},
  "estimated": true,
  "openings": [
    {"label": "窗", "x": 40, "w": 120, "bottom": 90, "h": 140}
  ],
  "fixtures": [
    {"label": "插座", "x": 20, "bottom": 30},
    {"label": "开关", "x": 310, "bottom": 130}
  ],
  "items": [
    {"id": "1", "label": "沙发", "x": 35, "w": 260, "bottom": 0, "h": 72, "new": true},
    {"id": "2", "label": "挂画", "x": 105, "w": 120, "bottom": 105, "h": 80},
    {"id": "3", "label": "窗帘杆", "x": 20, "w": 160, "bottom": 245, "h": 3}
  ]
}

- may_cover: true：窗帘、卷帘、放在镜子前的台灯这类本来就会和窗或别的东西重叠的，不报"挡住 / 重叠"。
- openings：门、窗、空调等不能挡的开口；fixtures：插座、开关、暖气阀这类小东西（只给位置）。
- items：家具和墙上的东西。id 是编号，和方案书物品表的编号对应。new: true 的高亮。标签自动带上编号，label 里不用再写（写了也不会重复）。
- --focus 可以一次给几件（逗号分隔），每件一条尺寸链往上叠；门窗轮廓会描在最上层，窗帘盖住窗时也看得到窗在哪。
- estimated: true 时，图上会标"尺寸为照片估算"，提醒量过再施工。
脚本会检查：超出墙面、互相重叠、挡住门窗、压住插座 / 开关，并在报告里列出来。
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from i18n import FONT, T, length, settings, unit_name  # noqa: E402

SCALE = 2.0
PAD_L, PAD_R, PAD_T, PAD_B = 90, 130, 70, 100


def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def overlap(a, b):
    return (a["x"] < b["x"] + b["w"] and a["x"] + a["w"] > b["x"]
            and a["bottom"] < b["bottom"] + b["h"] and a["bottom"] + a["h"] > b["bottom"])


def main():
    ap = argparse.ArgumentParser(description="画墙面立面尺寸图")
    ap.add_argument("layout")
    ap.add_argument("-o", "--out", default="elevation.svg")
    ap.add_argument("--lang", help="zh / zh-TW / en / ja / ko / es / fr / de（默认取 JSON 里的 lang，再默认 zh）")
    ap.add_argument("--units", choices=["metric", "imperial", "both", "taiwan"], help="显示单位（JSON 里永远写厘米）")
    ap.add_argument("--focus", help="只突出这一步要装的东西（逗号分隔的 id 或 label）：其他东西变淡、不标尺寸，"
                    "突出的东西画完整的尺寸线（离左墙、离地、宽、高）。给步骤示意图和上门安装的师傅用")
    ap.add_argument("--title", help="图的标题（例如「第 2 步：装窗帘杆」），不写就用墙名")
    a = ap.parse_args()
    data = json.load(open(a.layout, encoding="utf-8"))
    lang, units = settings(data, a)
    L = lambda cm, big=False: length(cm, units, big)
    wall = data["wall"]
    W, H = wall["width"], wall["height"]
    wname = wall.get("name", T(lang, "wall"))
    items = data.get("items", [])
    focus = set(x.strip() for x in (a.focus or "").split(",") if x.strip())
    n_focus = sum(1 for it in items if focus and (str(it.get("id", "")) in focus or it.get("label") in focus))
    PT = PAD_T + (34 + 24 * max(0, n_focus - 1) if focus else 0)  # 有 --focus 时，墙顶上方留尺寸链，一件东西一条
    is_focus = lambda it: not focus or str(it.get("id", "")) in focus or it.get("label") in focus
    openings = data.get("openings", [])
    fixtures = data.get("fixtures", [])

    X = lambda v: PAD_L + v * SCALE
    Y = lambda v: PT + (H - v) * SCALE  # 高度向上
    svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W*SCALE+PAD_L+PAD_R}" height="{H*SCALE+PT+PAD_B}" '
        f'font-family="{FONT}" font-size="12">',
        '<rect width="100%" height="100%" fill="#fff"/>',
        f'<text x="{PAD_L}" y="28" font-size="16" font-weight="600">'
        f'{esc(a.title or T(lang, "elev_title", name=wname, w=L(W, True), h=L(H, True)))}</text>',
    ]
    notes = []
    if data.get("estimated"):
        notes.append(T(lang, "estimated"))
    if not fixtures:
        notes.append(T(lang, "no_fixtures"))
    for i, n in enumerate(notes):
        svg.append(f'<text x="{PAD_L}" y="{48 + i * 16}" fill="#C0703A">{esc(n)}</text>')
    # 墙面、地面
    svg.append(f'<rect x="{X(0)}" y="{Y(H)}" width="{W*SCALE}" height="{H*SCALE}" fill="#FAF8F5" stroke="#222" stroke-width="2"/>')
    svg.append(f'<line x1="{X(0)-20}" y1="{Y(0)}" x2="{X(W)+20}" y2="{Y(0)}" stroke="#222" stroke-width="4"/>')
    # 左侧高度刻度：公制每 50cm，英制每 1 英尺
    step = 30.48 if units == "imperial" else 50
    h = 0.0
    while h <= H + 0.01:
        lab = f"{round(h / 30.48)}′" if units == "imperial" else f"{h:.0f}"
        svg.append(f'<line x1="{X(0)-8}" y1="{Y(h)}" x2="{X(0)}" y2="{Y(h)}" stroke="#999"/>')
        svg.append(f'<text x="{X(0)-12}" y="{Y(h)+4}" text-anchor="end" fill="#999">{lab}</text>')
        h += step
    svg.append(f'<text x="{X(W/2)}" y="{Y(0)+60}" text-anchor="middle" fill="#666">{esc(T(lang, "wall_width", w=L(W, True)))}</text>')

    report = [T(lang, "elev_head", name=wname, w=L(W, True), h=L(H, True)) + f" ({unit_name(units)})"]
    if not fixtures:
        report.append(T(lang, "no_fixtures"))

    for o in openings:
        svg.append(f'<rect x="{X(o["x"])}" y="{Y(o["bottom"]+o["h"])}" width="{o["w"]*SCALE}" height="{o["h"]*SCALE}" '
                   'fill="#E8F1F8" stroke="#7FB3D5" stroke-width="2"/>')
        if focus:
            continue  # 突出模式下门窗的名字在最上层重写一遍，这里不写，免得被盖住一半
        svg.append(f'<text x="{X(o["x"]+o["w"]/2)}" y="{Y(o["bottom"]+o["h"]/2)}" text-anchor="middle" fill="#3B6E91">'
                   f'{esc(o["label"])} {L(o["w"])}×{L(o["h"])}</text>')
        svg.append(f'<text x="{X(o["x"]+o["w"]/2)}" y="{Y(o["bottom"])+14}" text-anchor="middle" fill="#3B6E91" font-size="11">'
                   f'{esc(T(lang, "sill", v=L(o["bottom"])))}</text>')

    # 有 --focus 时先画不相关的（淡），再画这一步的东西，尺寸线压在最上面
    items = sorted(items, key=lambda it: is_focus(it))
    placed = []  # 已经写上的小字的范围，后写的避开前面的（几件东西叠在柜子上时不压字）

    late = []  # 文字最后统一画，免得被后画的家具盖住

    def put(x, y, text, color, anchor="start", up=False, bold=False):
        k = 1.15 if bold else 1
        w = sum((11 if ord(ch) > 0x2E80 else 6.2) * k for ch in str(text))
        x0 = x - w / 2 if anchor == "middle" else x
        for _ in range(12):
            if not any(x0 < b[1] and b[0] < x0 + w and y - 10 < b[3] and b[2] < y + 2 for b in placed):
                break
            y += -13 if up else 13
        placed.append((x0, x0 + w, y - 10, y + 2))
        fw = 'font-weight="600" ' if bold else ""
        late.append(f'<text x="{x}" y="{y}" text-anchor="{anchor}" fill="{color}" font-size="{12 if bold else 11}" '
                    f'{fw}paint-order="stroke" stroke="#fff" stroke-width="3">{esc(text)}</text>')

    chain_k = 0  # 第几条尺寸链（多件东西一起突出时，尺寸链一条一条往上叠，不重叠）
    chains_done = set()
    for idx, it in enumerate(items):
        it.setdefault("bottom", 0)
        if focus and not is_focus(it):
            svg.append(f'<rect x="{X(it["x"])}" y="{Y(it["bottom"]+it["h"])}" width="{it["w"]*SCALE}" height="{max(it["h"]*SCALE,3)}" '
                       'fill="#F2EFEA" stroke="#C9C3BA" stroke-width="1.2" stroke-dasharray="4 3" rx="2"/>')
            cy = Y(it["bottom"] + it["h"] / 2) if it["h"] >= 12 else Y(it["bottom"] + it["h"]) - 6
            mx, my = it["x"] + it["w"] / 2, it["bottom"] + it["h"] / 2  # 名字写在中心，中心落在要装的东西上就会被压住
            hidden = any(is_focus(f) and f["x"] - 4 < mx < f["x"] + f["w"] + 4
                         and f.get("bottom", 0) - 6 < my < f.get("bottom", 0) + f["h"] + 6 for f in items)
            if not hidden:  # 被这一步要装的东西压住的淡色物体，不写名字，免得和它的标签叠在一起
                # 名字写在左下角：中间常有这一步的离地高度线和文字
                svg.append(f'<text x="{X(it["x"])+5}" y="{Y(it["bottom"])-6}" fill="#AAA" font-size="11">{esc(it["label"])}</text>'
                           if it["h"] >= 30 else
                           f'<text x="{X(it["x"]+it["w"]/2)}" y="{cy}" text-anchor="middle" dominant-baseline="middle" fill="#AAA">'
                           f'{esc(it["label"])}</text>')
            continue
        if focus:
            it["new"] = True
            # 尺寸链画在墙顶上方（不压住门窗）：左墙 → 物体左边 → 物体右边 → 右墙，物体两边拉细引线上去
            C = "#C0703A"
            key = (round(it["x"]), round(it["w"]))
            dup = key in chains_done  # 两件东西左右位置一样（窗帘和吊环）时只画一条尺寸链
            chains_done.add(key)
            k_here = chain_k
            cy0 = Y(H) - 16 - 24 * chain_k
            right = W - it["x"] - it["w"]
            if not dup:
                chain_k += 1
                for xv in (0, it["x"], it["x"] + it["w"], W):
                    svg.append(f'<line x1="{X(xv)}" y1="{cy0-6}" x2="{X(xv)}" y2="{cy0+6}" stroke="{C}" stroke-width="1.3"/>')
                for xv in (it["x"], it["x"] + it["w"]):
                    svg.append(f'<line x1="{X(xv)}" y1="{cy0}" x2="{X(xv)}" y2="{Y(it["bottom"]+it["h"])}" stroke="{C}" stroke-width="0.8" stroke-dasharray="2 3"/>')
                svg.append(f'<line x1="{X(0)}" y1="{cy0}" x2="{X(W)}" y2="{cy0}" stroke="{C}" stroke-width="1.3"/>')
                for a0, a1 in ((0, it["x"]), (it["x"], it["x"] + it["w"]), (it["x"] + it["w"], W)):
                    if a1 - a0 > 0:
                        svg.append(f'<text x="{X((a0+a1)/2)}" y="{cy0-5}" text-anchor="middle" fill="{C}" font-weight="700" '
                                   f'paint-order="stroke" stroke="#fff" stroke-width="3">{L(a1-a0)}</text>')
            if it["bottom"] > 0:
                vx = X(it["x"] + it["w"] * min(0.85, 0.2 + 0.22 * k_here))  # 几件一起突出时，离地高度线错开
                svg.append(f'<line x1="{vx}" y1="{Y(0)}" x2="{vx}" y2="{Y(it["bottom"])}" stroke="{C}" stroke-width="1.3" stroke-dasharray="5 3"/>')
                svg.append(f'<text x="{vx+5}" y="{(Y(0)+Y(it["bottom"]))/2}" fill="{C}" font-weight="700" '
                           f'paint-order="stroke" stroke="#FAF8F5" stroke-width="3">{esc(T(lang, "height", v=L(it["bottom"])))}</text>')
        new = it.get("new")
        svg.append(f'<rect x="{X(it["x"])}" y="{Y(it["bottom"]+it["h"])}" width="{it["w"]*SCALE}" height="{max(it["h"]*SCALE,3)}" '
                   f'fill="{"#F5D9B8" if new else "#E3DED6"}" stroke="{"#C0703A" if new else "#777"}" stroke-width="2" rx="2"/>')
        tag = it["label"] if (not it.get("id") or str(it["label"]).startswith(str(it["id"]))) else f'{it["id"]} {it["label"]}' 
        cy = Y(it["bottom"] + it["h"] / 2) if it["h"] >= 12 else Y(it["bottom"] + it["h"]) - 6
        put(X(it["x"]+it["w"]/2), cy + 4, tag, "#222", "middle", up=True, bold=True)
        rx = X(it["x"] + it["w"]) + 4
        right = W - it["x"] - it["w"]
        if focus and it["h"] >= 15:
            pass  # 突出模式下离地高度已经用虚线标在物体下面，右边不再写底 / 顶，免得几件挨着时压字
        elif it["h"] < 15:  # 窗帘杆、搁板这类薄的，只标一个离地高度
            put(rx, Y(it["bottom"]), T(lang, "height", v=L(it["bottom"])), "#2E7D32")
        else:
            if it["bottom"] > 0:
                put(rx, Y(it["bottom"]), T(lang, "bottom", v=L(it["bottom"])), "#2E7D32", up=True)
            put(rx, Y(it["bottom"]+it["h"])+10, T(lang, "top", v=L(it["bottom"]+it["h"])), "#2E7D32")
        if not focus:  # 突出模式下墙顶的尺寸链已经写了宽和离左右的距离，不再重复
            by = Y(it["bottom"]) + 14 if it["bottom"] > 0 else Y(0) + 16
            put(X(it["x"]+it["w"]/2), by, T(lang, "width_pos", w=L(it["w"]), l=L(it["x"]), r=L(right)), "#555", "middle")
        report.append(T(lang, "elev_item", t=tag, w=L(it["w"]), b=L(it["bottom"]), tp=L(it["bottom"] + it["h"]),
                        l=L(it["x"]), r=L(right))
                      + (T(lang, "centre", c=L(it["bottom"] + it["h"] / 2)) if it["bottom"] > 0 else ""))
        if it["x"] < 0 or it["x"] + it["w"] > W or it["bottom"] + it["h"] > H:
            report.append(T(lang, "off_wall", a=tag))
        if it.get("may_cover"):  # 窗帘、卷帘这类本来就要盖住窗或挡在别的东西前面的，不报警
            continue
        for o in openings:
            if overlap(it, o):
                report.append(T(lang, "blocks", a=tag, b=o["label"]))
        for f in fixtures:
            if it["x"] <= f["x"] <= it["x"] + it["w"] and it["bottom"] <= f["bottom"] <= it["bottom"] + it["h"]:
                report.append(T(lang, "covers_fixture", a=tag, b=f["label"], v=L(f["bottom"])))

    for i, p in enumerate(items):
        if not is_focus(p):
            continue
        for q in items[i + 1:]:
            if overlap(p, q) and not (p.get("may_cover") or q.get("may_cover")):
                report.append(T(lang, "elev_overlap", a=p["label"], b=q["label"]))

    svg += late
    if focus:  # 突出的东西（比如窗帘）会盖住窗，安装时要看得到窗在哪：把门窗轮廓再描一遍在最上层
        for o in openings:
            svg.append(f'<rect x="{X(o["x"])}" y="{Y(o["bottom"]+o["h"])}" width="{o["w"]*SCALE}" height="{o["h"]*SCALE}" '
                       'fill="none" stroke="#3B6E91" stroke-width="1.5" stroke-dasharray="6 4"/>')
            svg.append(f'<text x="{X(o["x"]+o["w"]/2)}" y="{Y(o["bottom"]+o["h"])+16}" text-anchor="middle" fill="#3B6E91" font-size="11" '
                       f'paint-order="stroke" stroke="#fff" stroke-width="3">{esc(o["label"])} {L(o["w"])}×{L(o["h"])}</text>')
    for f in fixtures:
        svg.append(f'<rect x="{X(f["x"])-5}" y="{Y(f["bottom"])-5}" width="10" height="10" fill="#fff" stroke="#C0392B" stroke-width="1.5"/>')
        svg.append(f'<text x="{X(f["x"])+8}" y="{Y(f["bottom"])+4}" fill="#C0392B" font-size="11">{esc(f["label"])} {L(f["bottom"])}</text>')

    svg.append(f'<text x="{PAD_L}" y="{H*SCALE+PT+PAD_B-12}" fill="#666">{esc(T(lang, "legend_elev", u=unit_name(units)))}</text>')
    svg.append("</svg>")
    with open(a.out, "w", encoding="utf-8") as fh:
        fh.write("\n".join(svg))
    print("\n".join(report))
    print("\n" + T(lang, "done", f=a.out))


if __name__ == "__main__":
    sys.exit(main())
