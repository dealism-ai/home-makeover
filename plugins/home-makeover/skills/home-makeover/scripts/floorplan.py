#!/usr/bin/env python3
"""画一张带尺寸标注的俯视平面图，并算出家具之间、家具与墙之间的间距。

只用 Python 标准库。输入一个 JSON 文件，输出 SVG（浏览器可直接打开）和一段文字报告。

用法：
    python3 floorplan.py layout.json -o plan.svg
    python3 floorplan.py layout.json -o plan.svg --lang en --units imperial

多语言：--lang zh / en / ja / ko / es / fr / de（或 JSON 顶层写 "lang"）；图上的说明、图例和报告跟着换语言，
家具标签（label）和房间名由你按用户的语言写。单位：--units metric / imperial / both / taiwan（公分附台尺）（或 JSON 写 "units"）；
JSON 里永远用厘米，只在显示时换算（英制：家具和间距用英寸，房间尺寸用英尺 + 英寸）。

layout.json 格式（单位 cm，原点在房间左上角，x 向右、y 向下）：
{
  "room": {"name": "客厅", "width": 420, "depth": 360},
  "doors": [
    {"wall": "bottom", "offset": 20, "width": 90, "swing": "in", "hinge": "left"}
  ],
  "windows": [
    {"wall": "top", "offset": 100, "width": 180}
  ],
  "items": [
    {"label": "沙发 240×95", "x": 90, "y": 20, "w": 240, "d": 95, "new": true},
    {"label": "茶几", "x": 150, "y": 160, "w": 120, "d": 60},
    {"label": "电视柜", "x": 110, "y": 320, "w": 200, "d": 40}
  ],
  "min_gap": 80,
  "open_sides": ["left"]
}

- wall: top / bottom / left / right；offset 是门窗离该墙起点（左端或上端）的距离。
- items 都是不旋转的矩形；需要转 90° 时直接交换 w 和 d。
- new: true 的家具会高亮，表示这次要买 / 评估的那件。
- fixed: true：原有、这次不动的家具或固定橱柜。两件都是 fixed 时它们之间的间距只标数字，不报红（不强行改用户已有的布局）。
- min_gap（单件）：这件东西自己的合适间距，比如茶几写 40（沙发到茶几 40–45 本来就对），和它有关的间距按这个判断。
- snug: true：本来就该紧挨着的家具（床头柜贴床、衣柜贴墙角），和它有关的小间距不标红，免得用户误以为是问题。
- rug: true 的是地毯：画在家具下面（虚线框），不参与间距和重叠计算。用来表示地毯压在床或沙发下面多少。
  `--focus` 地毯时（"第 N 步：铺地毯"），它会当普通家具量离墙、离家具的距离，但不按通道宽度报红。
- 门 "type": "sliding"：推拉门 / 移门（日本的引き戸、美国的阳台推拉门），不画开启范围。
- 家具 "shape": "round"：圆桌、圆凳、圆形地毯，画成圆 / 椭圆。
- 有 "id" 的东西，标签自动带上编号（"K1 沙发"），label 里不用再写编号。
- open_sides：不是墙的边（通向餐区、开放厨房、走廊），可选 top / bottom / left / right。开放边画成虚线，
  不计算"到墙"的距离——那一侧的真实通道要靠把邻近家具（餐椅、餐桌）也作为 item 画进来算。
- 多房间（整屋）：顶层写 {"name": "全屋平面", "min_gap": 80, "rooms": [ {...}, {...} ]}，每个房间就是上面的单房间格式，
  再加 "origin": [x, y]（这个房间左上角在全屋里的位置，cm）。相邻房间共用的墙，两边房间都写同一扇门。
- estimated: true：尺寸是从照片按参照物估出来的（没有实测）。图上会标注，提醒量过再施工。
- min_gap：低于这个距离的间距标红（默认 80，主通道建议值）。标红只是提示：沙发到茶几这种本来就该 40–45 的间距，解读时按 references/clearances.md 判断，不要当成问题。
- 离墙小于 20 视为贴墙不标；中间隔着别的家具的间距也不标。家具之间再小的间距都会标出来。
"""
import argparse
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from i18n import FONT, T, length, settings, unit_name  # noqa: E402

SCALE = 1.5  # 1cm = 1.5px
PAD = 60


def gaps(items, room):
    """每件家具到四面墙、以及与其他家具在 x / y 方向上的净距（仅当两者在另一方向上有重叠时才算）。"""
    W, D = room["width"], room["depth"]
    res = []
    for i, a in enumerate(items):
        ax2, ay2 = a["x"] + a["w"], a["y"] + a["d"]
        opn = room.get("open_sides", [])
        if "left" not in opn:
            res.append((a, "wall_L", a["x"], ("h", 0, a["x"], a["y"] + a["d"] / 2)))
        if "right" not in opn:
            res.append((a, "wall_R", W - ax2, ("h", ax2, W, a["y"] + a["d"] / 2)))
        if "top" not in opn:
            res.append((a, "wall_T", a["y"], ("v", 0, a["y"], a["x"] + a["w"] / 2)))
        if "bottom" not in opn:
            res.append((a, "wall_B", D - ay2, ("v", ay2, D, a["x"] + a["w"] / 2)))
        for b in items[i + 1:]:
            bx2, by2 = b["x"] + b["w"], b["y"] + b["d"]
            ox = min(ax2, bx2) - max(a["x"], b["x"])
            oy = min(ay2, by2) - max(a["y"], b["y"])
            if ox > 0 and oy > 0:
                res.append((a, b["label"], -1, None))  # 重叠
                continue
            if ox > 0:  # 上下关系
                top, bot = (a, b) if a["y"] < b["y"] else (b, a)
                g = bot["y"] - (top["y"] + top["d"])
                mx = max(a["x"], b["x"]) + ox / 2
                res.append((top, bot["label"], g, ("v", top["y"] + top["d"], bot["y"], mx)))
            elif oy > 0:  # 左右关系
                l, r = (a, b) if a["x"] < b["x"] else (b, a)
                g = r["x"] - (l["x"] + l["w"])
                my = max(a["y"], b["y"]) + oy / 2
                res.append((l, r["label"], g, ("h", l["x"] + l["w"], r["x"], my)))
            else:  # 斜对角：算最近两个角之间的直线距离（比如沙发角到餐椅角之间能不能走人）
                dx = max(b["x"] - ax2, a["x"] - bx2, 0)
                dy = max(b["y"] - ay2, a["y"] - by2, 0)
                g = (dx * dx + dy * dy) ** 0.5
                cax = ax2 if b["x"] >= ax2 else a["x"]
                cay = ay2 if b["y"] >= ay2 else a["y"]
                cbx = b["x"] if b["x"] >= ax2 else bx2
                cby = b["y"] if b["y"] >= ay2 else by2
                res.append((a, b["label"], g, ("d", cax, cay, cbx, cby)))
    return res


def wall_segment(wall, offset, width, W, D):
    if wall == "top":
        return (offset, 0, offset + width, 0)
    if wall == "bottom":
        return (offset, D, offset + width, D)
    if wall == "left":
        return (0, offset, 0, offset + width)
    return (W, offset, W, offset + width)


def door_blocks(door, W, D):
    """门开启时扫过的方形区域（用于检查有没有家具挡门）。推拉门（"type": "sliding"）不占开启范围。"""
    w, o, wall = door["width"], door["offset"], door["wall"]
    if door.get("type") == "sliding":
        return None
    inward = door.get("swing", "in") == "in"
    if not inward:
        return None
    if wall == "top":
        return (o, 0, w, w)
    if wall == "bottom":
        return (o, D - w, w, w)
    if wall == "left":
        return (0, o, w, w)
    return (W - w, o, w, w)


def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def draw_room(data, OX, OY, min_gap, lang="zh", units="metric", focus=None):
    """画一个房间，返回 (svg 片段, 报告行)。OX/OY 是这个房间左上角在画布上的像素位置。"""
    room = data["room"]
    W, D = room["width"], room["depth"]
    focus = focus or set()
    _f = lambda it: str(it.get("id", "")) in focus or it.get("label") in focus
    # 地毯平时画在最底层、不参与间距计算；这一步要摆的正是地毯时（--focus 地毯），把它当普通家具量距离
    rugs = [i for i in data.get("items", []) if i.get("rug") and not (focus and _f(i))]
    items = [i for i in data.get("items", []) if not i.get("rug") or (focus and _f(i))]
    for i in items + rugs:  # 标签带编号（"K1 沙发"），和清单、步骤里的编号对得上
        if i.get("id") and not str(i["label"]).startswith(str(i["id"])):
            i["label"] = f'{i["id"]} {i["label"]}'

    L = lambda cm, big=False: length(cm, units, big)
    name_of = lambda o: T(lang, o) if o in ("wall_L", "wall_R", "wall_T", "wall_B") else o
    px = lambda v: v * SCALE + OX
    py = lambda v: v * SCALE + OY
    is_focus = lambda it: not focus or str(it.get("id", "")) in focus or it.get("label") in focus
    focus_labels = set(i["label"] for i in items if is_focus(i))

    svg = [
        f'<text x="{px(0)}" y="{py(0)-12}" font-size="15" font-weight="600">{esc(room.get("name", T(lang, "room")))} '
        f'{L(W, True)}×{L(D, True)}</text>',
        f'<rect x="{px(0)}" y="{py(0)}" width="{W*SCALE}" height="{D*SCALE}" fill="#FAF8F5"/>',
    ]
    open_sides = data.get("open_sides") or room.get("open_sides", [])  # 写在顶层或 room 里都认
    room["open_sides"] = open_sides
    sides = {"top": (0, 0, W, 0), "bottom": (0, D, W, D), "left": (0, 0, 0, D), "right": (W, 0, W, D)}
    for side, (x1, y1, x2, y2) in sides.items():
        style = 'stroke="#999" stroke-width="2" stroke-dasharray="8 6"' if side in open_sides else 'stroke="#222" stroke-width="4"'
        svg.append(f'<line x1="{px(x1)}" y1="{py(y1)}" x2="{px(x2)}" y2="{py(y2)}" {style} stroke-linecap="square"/>')

    report = [f"{room.get('name', T(lang, 'room'))}: {L(W, True)} × {L(D, True)} ({unit_name(units)})"]

    for win in data.get("windows", []):
        x1, y1, x2, y2 = wall_segment(win["wall"], win["offset"], win["width"], W, D)
        svg.append(f'<line x1="{px(x1)}" y1="{py(y1)}" x2="{px(x2)}" y2="{py(y2)}" stroke="#7FB3D5" stroke-width="8"/>')

    for door in data.get("doors", []):
        x1, y1, x2, y2 = wall_segment(door["wall"], door["offset"], door["width"], W, D)
        svg.append(f'<line x1="{px(x1)}" y1="{py(y1)}" x2="{px(x2)}" y2="{py(y2)}" stroke="#fff" stroke-width="8" data-door="1"/>')
        blk = door_blocks(door, W, D)
        if blk:
            bx, by, bw, bd = blk
            svg.append(f'<rect x="{px(bx)}" y="{py(by)}" width="{bw*SCALE}" height="{bd*SCALE}" '
                       'fill="none" stroke="#999" stroke-dasharray="4 4"/>')
            for it in items:
                if it["x"] < bx + bw and it["x"] + it["w"] > bx and it["y"] < by + bd and it["y"] + it["d"] > by:
                    report.append(T(lang, "blocks_door", a=it["label"]))

    for rg in rugs:  # 地毯画在最底层，虚线框，不参与间距和重叠计算
        svg.append(f'<rect x="{px(rg["x"])}" y="{py(rg["y"])}" width="{rg["w"]*SCALE}" height="{rg["d"]*SCALE}" '
                   'fill="#EFE6D4" stroke="#B59A74" stroke-width="1.5" stroke-dasharray="6 4" rx="2"/>')
        svg.append(f'<text x="{px(rg["x"])+6}" y="{py(rg["y"]+rg["d"])-6}" fill="#8A6F4D" font-size="11">'
                   f'{esc(rg["label"])}</text>')
        if rg["x"] < 0 or rg["y"] < 0 or rg["x"] + rg["w"] > W or rg["y"] + rg["d"] > D:
            report.append(T(lang, "out_of_room", a=rg["label"]))

    items_draw = sorted(items, key=lambda i: 0 if i.get("rug") else 1)  # 地毯先画，家具压在上面
    for it in items_draw:
        if focus and not is_focus(it):  # 不是这一步的东西：淡色虚线，只写名字
            if it.get("shape") == "round":
                svg.append(f'<ellipse cx="{px(it["x"] + it["w"] / 2)}" cy="{py(it["y"] + it["d"] / 2)}" rx="{it["w"]*SCALE/2}" ry="{it["d"]*SCALE/2}" '
                           'fill="#F2EFEA" stroke="#C9C3BA" stroke-width="1.2" stroke-dasharray="4 3"/>')
            else:
                svg.append(f'<rect x="{px(it["x"])}" y="{py(it["y"])}" width="{it["w"]*SCALE}" height="{it["d"]*SCALE}" '
                           'fill="#F2EFEA" stroke="#C9C3BA" stroke-width="1.2" stroke-dasharray="4 3" rx="3"/>')
            svg.append(f'<text x="{px(it["x"] + it["w"] / 2)}" y="{py(it["y"] + it["d"] / 2)}" text-anchor="middle" '
                       f'dominant-baseline="middle" fill="#AAA">{esc(it["label"])}</text>')
            continue
        hi = it.get("new") or focus
        fill = "#F5D9B8" if hi else "#E3DED6"
        if it.get("rug"):  # 地毯半透明，压在它上面的茶几、床脚还看得见
            fill = fill + '" fill-opacity="0.55' 
        stroke = "#C0703A" if hi else "#777"
        if it.get("shape") == "round":  # 圆桌、圆凳、圆形地毯：画成椭圆
            svg.append(f'<ellipse cx="{px(it["x"] + it["w"] / 2)}" cy="{py(it["y"] + it["d"] / 2)}" rx="{it["w"]*SCALE/2}" ry="{it["d"]*SCALE/2}" '
                       f'fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
        else:
            svg.append(f'<rect x="{px(it["x"])}" y="{py(it["y"])}" width="{it["w"]*SCALE}" height="{it["d"]*SCALE}" '
                       f'fill="{fill}" stroke="{stroke}" stroke-width="2" rx="3"/>')
        cx, cy = px(it["x"] + it["w"] / 2), py(it["y"] + it["d"] / 2)
        if it.get("rug"):  # 地毯中间常压着茶几：名字写在左下角
            svg.append(f'<text x="{px(it["x"])+8}" y="{py(it["y"]+it["d"])-8}" font-weight="600">{esc(it["label"])}</text>')
        else:
            svg.append(f'<text x="{cx}" y="{cy}" text-anchor="middle" dominant-baseline="middle">{esc(it["label"])}</text>')
        out = ((it["x"] < 0 and "left" not in open_sides) or (it["y"] < 0 and "top" not in open_sides)
               or (it["x"] + it["w"] > W and "right" not in open_sides) or (it["y"] + it["d"] > D and "bottom" not in open_sides))
        if out:
            report.append(T(lang, "out_of_room", a=it["label"]))

    placed = []  # 已放下的标注文字框，避免互相重叠

    def label(x, y, text, color, anchor="middle", baseline=""):
        w = 7.5 * len(text) + 4
        h = 14
        x0 = x - w / 2 if anchor == "middle" else x
        for k in range(8):
            yy = y + (k // 2 + 1) * 13 * (1 if k % 2 else -1) if k else y
            box = (x0, yy - h, x0 + w, yy)
            if not any(box[0] < b[2] and box[2] > b[0] and box[1] < b[3] and box[3] > b[1] for b in placed):
                placed.append(box)
                extra = f' dominant-baseline="{baseline}"' if baseline else ""
                return (f'<text x="{x}" y="{yy}" text-anchor="{anchor}"{extra} fill="{color}" '
                        f'font-weight="600" paint-order="stroke" stroke="#FAF8F5" stroke-width="3">{text}</text>')
        return f'<text x="{x}" y="{y}" text-anchor="{anchor}" fill="{color}" font-weight="600">{text}</text>'

    def blocked(line, a, other):
        """间距线上隔着别的家具时，这段间距没有意义（比如沙发到电视柜中间有茶几）。"""
        if line[0] == "d":
            return False
        kind, s, e, m = line
        for c in items:
            if c is a or c["label"] == other or c.get("rug"):  # 地毯在家具下面，不算"中间隔着东西"
                continue
            if kind == "h" and c["y"] < m < c["y"] + c["d"] and c["x"] < e and c["x"] + c["w"] > s:
                return True
            if kind == "v" and c["x"] < m < c["x"] + c["w"] and c["y"] < e and c["y"] + c["d"] > s:
                return True
        return False

    for a, other, g, line in gaps(items, room):
        if focus and a["label"] not in focus_labels and other not in focus_labels:
            continue  # 这一步只标和要装的东西有关的距离
        o_item = next((i for i in items if i["label"] == other), {})
        if g < 0:
            if not (a.get("rug") or o_item.get("rug")):  # 家具压在地毯上是本来就该这样，不算重叠
                report.append(T(lang, "overlap", a=a["label"], b=name_of(other)))
            continue
        # 离墙小于 20 视为贴墙，大于 250 视为开阔，都不标；中间隔着家具的也不标。家具之间的小间距一定要标——那往往就是问题
        is_wall = other in ("wall_L", "wall_R", "wall_T", "wall_B")
        if (is_wall and g < 20) or g == 0 or g > 250 or line is None or blocked(line, a, other):
            continue
        snug = (a.get("snug") or a.get("rug") or o_item.get("snug") or o_item.get("rug")  # 地毯边上不是通道，不按通道宽度报红
                or (a.get("fixed") and o_item.get("fixed")))  # 两件都是原有、这次不动的：只标数字，不报红
        # 单件可以写自己的 min_gap（茶几 40：沙发到茶几 40–45 本来就对），和它有关的间距按较小的那个判断
        need = min([v for v in (a.get("min_gap"), o_item.get("min_gap")) if v is not None] or [min_gap])
        tight = g < need and not snug
        color = "#C0392B" if tight else "#2E7D32"
        if line[0] == "d" and not tight:
            continue  # 斜对角的宽松间距不画，免得满图交叉线；只有挤的才标出来
        if line[0] == "d":
            _, x1, y1, x2, y2 = line
            svg.append(f'<line x1="{px(x1)}" y1="{py(y1)}" x2="{px(x2)}" y2="{py(y2)}" stroke="{color}" stroke-width="1.5" stroke-dasharray="3 3"/>')
            svg.append(label(px((x1+x2)/2)+5, py((y1+y2)/2), f"{L(g)}↗", color, "start"))
            report.append(T(lang, "gap", a=a["label"], b=name_of(other), g=L(g)) + T(lang, "diag")
                          + (T(lang, "below", m=L(need)) if tight else ""))
            continue
        kind, s, e, m = line
        if kind == "h":
            svg.append(f'<line x1="{px(s)}" y1="{py(m)}" x2="{px(e)}" y2="{py(m)}" stroke="{color}" stroke-width="1.5" marker-start="" />')
            svg.append(label(px((s+e)/2), py(m)-5, L(g), color))
        else:
            svg.append(f'<line x1="{px(m)}" y1="{py(s)}" x2="{px(m)}" y2="{py(e)}" stroke="{color}" stroke-width="1.5"/>')
            svg.append(label(px(m)+5, py((s+e)/2)+5, L(g), color, "start"))
        report.append(T(lang, "gap", a=a["label"], b=name_of(other), g=L(g))
                      + (T(lang, "below", m=L(need)) if tight else ""))

    return svg, report


def main():
    ap = argparse.ArgumentParser(description="画带尺寸标注的平面图")
    ap.add_argument("layout")
    ap.add_argument("-o", "--out", default="plan.svg")
    ap.add_argument("--lang", help="zh / zh-TW / en / ja / ko / es / fr / de（默认取 JSON 里的 lang，再默认 zh）")
    ap.add_argument("--units", choices=["metric", "imperial", "both", "taiwan"], help="显示单位（JSON 里永远写厘米）")
    ap.add_argument("--focus", help="只突出这一步要摆的东西（逗号分隔的 id 或 label）：其他家具变淡，只标和它有关的距离")
    ap.add_argument("--title", help="图的标题（例如「第 3 步：摆地毯」）")
    args = ap.parse_args()
    focus = set(x.strip() for x in (args.focus or "").split(",") if x.strip())

    data = json.load(open(args.layout, encoding="utf-8"))
    lang, units = settings(data, args)
    min_gap = data.get("min_gap", 80)
    # 单房间：顶层就是一个房间；多房间：rooms 列表，每个房间带 origin [x, y]（cm，全屋坐标）
    rooms = data["rooms"] if "rooms" in data else [dict(data, origin=[0, 0])]
    max_x = max(r["origin"][0] + r["room"]["width"] for r in rooms)
    max_y = max(r["origin"][1] + r["room"]["depth"] for r in rooms)
    top = PAD + 20 + (22 if data.get("estimated") and (args.title or ("rooms" in data and data.get("name"))) else 0)
    legend = T(lang, "legend_plan", u=unit_name(units), m=length(min_gap, units))
    all_doors = [d for r in rooms for d in r.get("doors", [])]
    if not any(d.get("type") != "sliding" and d.get("swing", "in") == "in" for d in all_doors):
        parts = legend.split(" · ")
        legend = " · ".join(parts[:2] + parts[3:])  # 没有内开门时去掉"虚线框 = 门开启范围"
    text_w = sum(13 if ord(ch) > 0x2E80 else 7 for ch in legend)  # 中日韩文字约是拉丁字母的两倍宽
    canvas_w = max(max_x * SCALE + 2 * PAD, text_w + 2 * PAD)
    svg = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{canvas_w}" height="{max_y*SCALE+top+PAD+40}" '
        f'font-family="{FONT}" font-size="12">',
        '<rect width="100%" height="100%" fill="#fff"/>',
    ]
    if data.get("estimated"):  # 有标题时放到标题下一行，免得重叠
        ey = 46 if (args.title or ("rooms" in data and data.get("name"))) else 26
        svg.append(f'<text x="{PAD if ey == 46 else max_x*SCALE+PAD}" y="{ey}" text-anchor="{"start" if ey == 46 else "end"}" fill="#C0703A">{esc(T(lang, "estimated"))}</text>')
    if args.title or ("rooms" in data and data.get("name")):
        svg.append(f'<text x="{PAD}" y="26" font-size="17" font-weight="700">{esc(args.title or data["name"])}</text>')
    report, doors = [], []
    for r in rooms:
        part, rep = draw_room(r, PAD + r["origin"][0] * SCALE, top + r["origin"][1] * SCALE, min_gap, lang, units, focus)
        svg += [s for s in part if 'data-door' not in s]
        doors += [s for s in part if 'data-door' in s]
        report += rep + [""]
    svg += doors  # 门洞最后画，免得被相邻房间的墙盖住
    svg.append(f'<text x="{PAD}" y="{max_y*SCALE+top+PAD+20}" fill="#666">'
               f'{esc(legend)}</text>')
    svg.append("</svg>")

    with open(args.out, "w", encoding="utf-8") as f:
        f.write("\n".join(svg))
    print("\n".join(report).rstrip())
    print("\n" + T(lang, "done", f=args.out))


if __name__ == "__main__":
    sys.exit(main())
