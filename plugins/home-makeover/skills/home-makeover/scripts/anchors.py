#!/usr/bin/env python3
"""效果图机位检查：比较锚点在原图和效果图里的位置，判断机位是否变了。

用法：
    python3 anchors.py before.jpg render.jpg --a "门框左边:445,300:455,302" --a "吸顶灯:708,72:729,68" --a "右墙角:1150,200:1148,205"

每个 --a 是 "名字:原图x,原图y:效果图x,效果图y"，坐标用各自图片的像素（两张图尺寸不同也可以，会换算成百分比）。
至少 3 个锚点，左右两边各至少一个靠近画面边缘。

判定（和 references/render-prompts.md 一致）：
- 任何一个锚点偏移超过 6%（占画面宽 / 高）→ 机位变了
- 相距最远的两个锚点之间的距离变了超过 4% → 整体拉近或拉远了
- 所有偏移都在 2% 以内 → 量测误差，通过
"""
import argparse
import sys

try:
    from PIL import Image
except ImportError:
    Image = None


def size_of(path):
    if Image is None:
        sys.exit("需要 Pillow：pip install pillow")
    with Image.open(path) as im:
        return im.size


def main():
    ap = argparse.ArgumentParser(description="效果图机位检查")
    ap.add_argument("before")
    ap.add_argument("render")
    ap.add_argument("--a", action="append", required=True, help='"名字:x,y:x,y"（原图像素 : 效果图像素）')
    a = ap.parse_args()
    (bw, bh), (rw, rh) = size_of(a.before), size_of(a.render)
    pts = []
    for spec in a.a:
        name, p0, p1 = spec.rsplit(":", 2)
        x0, y0 = map(float, p0.split(","))
        x1, y1 = map(float, p1.split(","))
        pts.append((name, x0 / bw * 100, y0 / bh * 100, x1 / rw * 100, y1 / rh * 100))
    if len(pts) < 3:
        print("提示：至少给 3 个锚点，左右两边各一个靠近边缘。")
    worst = 0
    print(f"原图 {bw}×{bh}，效果图 {rw}×{rh}（位置是占画面宽 / 高的百分比）")
    for name, x0, y0, x1, y1 in pts:
        d = max(abs(x1 - x0), abs(y1 - y0))
        worst = max(worst, d)
        print(f"  {name}: ({x0:.1f}, {y0:.1f}) → ({x1:.1f}, {y1:.1f})  偏移 {d:.1f}%")
    # 相距最远的两个锚点
    best = None
    for i in range(len(pts)):
        for j in range(i + 1, len(pts)):
            d0 = ((pts[i][1] - pts[j][1]) ** 2 + (pts[i][2] - pts[j][2]) ** 2) ** 0.5
            if best is None or d0 > best[0]:
                d1 = ((pts[i][3] - pts[j][3]) ** 2 + (pts[i][4] - pts[j][4]) ** 2) ** 0.5
                best = (d0, d1, pts[i][0], pts[j][0])
    scale = None
    if best and best[0] > 0:
        scale = best[1] / best[0]
        print(f"  间距 {best[2]} ↔ {best[3]}：{best[0]:.1f}% → {best[1]:.1f}%，比例 {scale:.3f}")
    if worst <= 2:
        print("结果：通过（偏移都在 2% 以内，属于量测误差）")
        return 0
    if worst > 6:
        print("结果：不过——有锚点偏移超过 6%，机位变了，要重出")
        return 1
    if scale and abs(scale - 1) > 0.04:
        print(f"结果：不过——整体{'拉近' if scale > 1 else '拉远'}了 {abs(scale - 1) * 100:.0f}%，要重出")
        return 1
    print("结果：通过")
    return 0


if __name__ == "__main__":
    sys.exit(main())
