"""floorplan.py 和 elevation.py 共用的多语言文字和单位格式。

加一种语言：在 STRINGS 里复制 "en" 那一组，翻译每个值（保留 {花括号} 里的变量名）。
没有翻译的键会退回英文。尺寸在 JSON 里永远用厘米，只在显示时换算。
"""

STRINGS = {
    "zh": {
        "wall_L": "左墙", "wall_R": "右墙", "wall_T": "上墙", "wall_B": "下墙",
        "room": "房间", "wall": "墙面",
        "estimated": "尺寸为照片估算（约 ±10–15%），量过再施工",
        "blocks_door": "⚠ {a} 挡住了门的开启范围",
        "out_of_room": "⚠ {a} 超出了房间边界——放不下",
        "overlap": "⚠ {a} 和 {b} 重叠",
        "gap": "{a} ↔ {b}：{g}",
        "diag": "（斜对角最近距离）",
        "below": "（低于 {m}）",
        "legend_plan": "单位 {u} · 红色 = 低于 {m} · 虚线框 = 门开启范围 · 蓝线 = 窗 · 灰色虚线边 = 开放边（不是墙） · 橙色 = 本次新增 / 评估的家具",
        "elev_title": "{name} 立面 {w}×{h}",
        "sill": "下沿离地 {v}",
        "bottom": "底 {v}", "top": "顶 {v}", "height": "离地 {v}",
        "width_pos": "宽 {w} · 离左 {l} · 离右 {r}",
        "wall_width": "墙宽 {w}",
        "elev_item": "{t}：宽 {w}，离地 {b}–{tp}，离左墙 {l}，离右墙 {r}",
        "centre": "，中心高 {c}",
        "elev_head": "{name}：宽 {w}，高 {h}",
        "off_wall": "⚠ {a} 超出了墙面",
        "blocks": "⚠ {a} 挡住了{b}",
        "covers_fixture": "⚠ {a} 压住了{b}（离地 {v}）——要么挪开，要么确认能从侧面插拔",
        "elev_overlap": "⚠ {a} 和 {b} 在立面上重叠（如果是一前一后摆放可以忽略）",
        "legend_elev": "单位 {u} · 高度从地面量起 · 橙色 = 新增 · 蓝色 = 门窗等开口 · 红框 = 插座 / 开关",
        "no_fixtures": "这面墙的插座 / 开关位置照片里看不到，现场确认",
        "done": "已生成：{f}",
    },
    "zh-TW": {
        "wall_L": "左牆",
        "wall_R": "右牆",
        "wall_T": "上牆",
        "wall_B": "下牆",
        "room": "房間",
        "wall": "牆面",
        "estimated": "尺寸為照片估算（約 ±10–15%），量過再施工",
        "blocks_door": "⚠ {a} 擋住了門的開啟範圍",
        "out_of_room": "⚠ {a} 超出了房間邊界——放不下",
        "overlap": "⚠ {a} 和 {b} 重疊",
        "gap": "{a} ↔ {b}：{g}",
        "diag": "（斜對角最近距離）",
        "below": "（低於 {m}）",
        "legend_plan": "單位 {u} · 紅色 = 低於 {m} · 虛線框 = 門開啟範圍 · 藍線 = 窗 · 灰色虛線邊 = 開放邊（不是牆） · 橘色 = 本次新增 / 評估的家具",
        "elev_title": "{name} 立面 {w}×{h}",
        "sill": "下緣離地 {v}",
        "bottom": "底 {v}",
        "top": "頂 {v}",
        "height": "離地 {v}",
        "width_pos": "寬 {w} · 離左 {l} · 離右 {r}",
        "wall_width": "牆寬 {w}",
        "elev_item": "{t}：寬 {w}，離地 {b}–{tp}，離左牆 {l}，離右牆 {r}",
        "centre": "，中心高 {c}",
        "elev_head": "{name}：寬 {w}，高 {h}",
        "off_wall": "⚠ {a} 超出了牆面",
        "blocks": "⚠ {a} 擋住了{b}",
        "covers_fixture": "⚠ {a} 壓住了{b}（離地 {v}）——要嘛移開，要嘛確認能從側面插拔",
        "elev_overlap": "⚠ {a} 和 {b} 在立面上重疊（如果是一前一後擺放可以忽略）",
        "legend_elev": "單位 {u} · 高度從地面量起 · 橘色 = 新增 · 藍色 = 門窗等開口 · 紅框 = 插座 / 開關",
        "no_fixtures": "這面牆的插座 / 開關位置照片裡看不到，現場確認",
        "done": "已產生：{f}"
    },
    "en": {
        "wall_L": "left wall", "wall_R": "right wall", "wall_T": "top wall", "wall_B": "bottom wall",
        "room": "Room", "wall": "Wall",
        "estimated": "Sizes estimated from photos (about ±10–15%) — measure before building",
        "blocks_door": "⚠ {a} blocks the door swing",
        "out_of_room": "⚠ {a} extends outside the room — it does not fit",
        "overlap": "⚠ {a} overlaps {b}",
        "gap": "{a} ↔ {b}: {g}",
        "diag": " (diagonal, nearest corners)",
        "below": " (below {m})",
        "legend_plan": "Units {u} · red = below {m} · dashed box = door swing · blue = window · grey dashed edge = open side (no wall) · orange = new / evaluated item",
        "elev_title": "{name} elevation {w}×{h}",
        "sill": "sill {v} above floor",
        "bottom": "bottom {v}", "top": "top {v}", "height": "{v} above floor",
        "width_pos": "W {w} · {l} from left · {r} from right",
        "wall_width": "Wall width {w}",
        "elev_item": "{t}: W {w}, {b}–{tp} above floor, {l} from left wall, {r} from right wall",
        "centre": ", centre at {c}",
        "elev_head": "{name}: W {w}, H {h}",
        "off_wall": "⚠ {a} runs off the wall",
        "blocks": "⚠ {a} blocks the {b}",
        "covers_fixture": "⚠ {a} covers the {b} ({v} above floor) — move it or confirm the plug can be reached from the side",
        "elev_overlap": "⚠ {a} and {b} overlap in elevation (ignore if one stands in front of the other)",
        "legend_elev": "Units {u} · heights from finished floor · orange = new · blue = openings · red box = outlet / switch",
        "no_fixtures": "Outlets / switches on this wall are not visible in the photo — confirm on site",
        "done": "Written: {f}",
    },
    "ja": {
        "wall_L": "左の壁", "wall_R": "右の壁", "wall_T": "上の壁", "wall_B": "下の壁",
        "room": "部屋", "wall": "壁面",
        "estimated": "寸法は写真からの推定（約 ±10–15%）。施工前に実測してください",
        "blocks_door": "⚠ {a} がドアの開閉範囲をふさいでいます",
        "out_of_room": "⚠ {a} が部屋からはみ出しています（入りません）",
        "overlap": "⚠ {a} と {b} が重なっています",
        "gap": "{a} ↔ {b}：{g}",
        "diag": "（斜め・最短距離）",
        "below": "（{m} 未満）",
        "legend_plan": "単位 {u} · 赤 = {m} 未満 · 破線の枠 = ドアの開閉範囲 · 青線 = 窓 · 灰色の破線 = 壁のない側 · オレンジ = 新規 / 検討中の家具",
        "elev_title": "{name} 立面 {w}×{h}",
        "sill": "下端 床から {v}",
        "bottom": "下端 {v}", "top": "上端 {v}", "height": "床から {v}",
        "width_pos": "幅 {w} · 左から {l} · 右から {r}",
        "wall_width": "壁の幅 {w}",
        "elev_item": "{t}：幅 {w}、床から {b}–{tp}、左の壁から {l}、右の壁から {r}",
        "centre": "、中心高さ {c}",
        "elev_head": "{name}：幅 {w}、高さ {h}",
        "off_wall": "⚠ {a} が壁からはみ出しています",
        "blocks": "⚠ {a} が{b}をふさいでいます",
        "covers_fixture": "⚠ {a} が{b}（床から {v}）をふさいでいます。移動するか、横から差し込めるか確認してください",
        "elev_overlap": "⚠ {a} と {b} が立面で重なっています（前後に置く場合は問題ありません）",
        "legend_elev": "単位 {u} · 高さは床から · オレンジ = 新規 · 青 = 開口部 · 赤枠 = コンセント / スイッチ",
        "no_fixtures": "この壁のコンセント / スイッチは写真で見えません。現地で確認してください",
        "done": "作成しました：{f}",
    },
    "ko": {
        "wall_L": "왼쪽 벽", "wall_R": "오른쪽 벽", "wall_T": "위쪽 벽", "wall_B": "아래쪽 벽",
        "room": "방", "wall": "벽면",
        "estimated": "치수는 사진으로 추정한 값입니다(약 ±10–15%). 시공 전에 실측하세요",
        "blocks_door": "⚠ {a}이(가) 문 여닫는 범위를 막습니다",
        "out_of_room": "⚠ {a}이(가) 방 밖으로 나갑니다 — 들어가지 않습니다",
        "overlap": "⚠ {a}와(과) {b}이(가) 겹칩니다",
        "gap": "{a} ↔ {b}: {g}",
        "diag": " (대각선 최단 거리)",
        "below": " ({m} 미만)",
        "legend_plan": "단위 {u} · 빨강 = {m} 미만 · 점선 상자 = 문 여닫는 범위 · 파란 선 = 창문 · 회색 점선 = 벽 없는 쪽 · 주황 = 새로 들이거나 검토하는 가구",
        "elev_title": "{name} 입면 {w}×{h}",
        "sill": "하단 바닥에서 {v}",
        "bottom": "하단 {v}", "top": "상단 {v}", "height": "바닥에서 {v}",
        "width_pos": "폭 {w} · 왼쪽에서 {l} · 오른쪽에서 {r}",
        "wall_width": "벽 폭 {w}",
        "elev_item": "{t}: 폭 {w}, 바닥에서 {b}–{tp}, 왼쪽 벽에서 {l}, 오른쪽 벽에서 {r}",
        "centre": ", 중심 높이 {c}",
        "elev_head": "{name}: 폭 {w}, 높이 {h}",
        "off_wall": "⚠ {a}이(가) 벽 밖으로 나갑니다",
        "blocks": "⚠ {a}이(가) {b}을(를) 막습니다",
        "covers_fixture": "⚠ {a}이(가) {b}(바닥에서 {v})을(를) 가립니다 — 옮기거나 옆에서 꽂을 수 있는지 확인하세요",
        "elev_overlap": "⚠ {a}와(과) {b}이(가) 입면에서 겹칩니다(앞뒤로 놓는 경우는 무시)",
        "legend_elev": "단위 {u} · 높이는 바닥 기준 · 주황 = 새로 설치 · 파랑 = 개구부 · 빨간 상자 = 콘센트 / 스위치",
        "no_fixtures": "이 벽의 콘센트 / 스위치는 사진에서 보이지 않습니다 — 현장에서 확인하세요",
        "done": "생성됨: {f}",
    },
    "es": {
        "wall_L": "pared izquierda", "wall_R": "pared derecha", "wall_T": "pared superior", "wall_B": "pared inferior",
        "room": "Habitación", "wall": "Pared",
        "estimated": "Medidas estimadas a partir de fotos (±10–15 % aprox.): mida antes de ejecutar",
        "blocks_door": "⚠ {a} bloquea la apertura de la puerta",
        "out_of_room": "⚠ {a} se sale de la habitación: no cabe",
        "overlap": "⚠ {a} se superpone con {b}",
        "gap": "{a} ↔ {b}: {g}",
        "diag": " (diagonal, esquinas más cercanas)",
        "below": " (menos de {m})",
        "legend_plan": "Unidades {u} · rojo = menos de {m} · recuadro discontinuo = apertura de puerta · azul = ventana · borde gris discontinuo = lado abierto (sin pared) · naranja = mueble nuevo / evaluado",
        "elev_title": "{name} alzado {w}×{h}",
        "sill": "alféizar a {v} del suelo",
        "bottom": "base {v}", "top": "parte superior {v}", "height": "a {v} del suelo",
        "width_pos": "ancho {w} · {l} desde la izquierda · {r} desde la derecha",
        "wall_width": "Ancho de pared {w}",
        "elev_item": "{t}: ancho {w}, de {b} a {tp} del suelo, {l} desde la pared izquierda, {r} desde la derecha",
        "centre": ", centro a {c}",
        "elev_head": "{name}: ancho {w}, alto {h}",
        "off_wall": "⚠ {a} se sale de la pared",
        "blocks": "⚠ {a} bloquea {b}",
        "covers_fixture": "⚠ {a} tapa {b} (a {v} del suelo): muévalo o confirme que se puede enchufar por el lado",
        "elev_overlap": "⚠ {a} y {b} se superponen en alzado (ignórelo si uno va delante del otro)",
        "legend_elev": "Unidades {u} · alturas desde el suelo · naranja = nuevo · azul = huecos · recuadro rojo = enchufe / interruptor",
        "no_fixtures": "Los enchufes / interruptores de esta pared no se ven en la foto: confírmelos en obra",
        "done": "Generado: {f}",
    },
    "fr": {
        "wall_L": "mur gauche", "wall_R": "mur droit", "wall_T": "mur du haut", "wall_B": "mur du bas",
        "room": "Pièce", "wall": "Mur",
        "estimated": "Dimensions estimées d'après les photos (±10–15 % env.) — mesurez avant les travaux",
        "blocks_door": "⚠ {a} gêne l'ouverture de la porte",
        "out_of_room": "⚠ {a} dépasse de la pièce — ça ne rentre pas",
        "overlap": "⚠ {a} chevauche {b}",
        "gap": "{a} ↔ {b} : {g}",
        "diag": " (en diagonale, coins les plus proches)",
        "below": " (moins de {m})",
        "legend_plan": "Unités {u} · rouge = moins de {m} · cadre pointillé = ouverture de porte · bleu = fenêtre · bord gris pointillé = côté ouvert (sans mur) · orange = meuble nouveau / étudié",
        "elev_title": "{name} élévation {w}×{h}",
        "sill": "allège à {v} du sol",
        "bottom": "bas {v}", "top": "haut {v}", "height": "à {v} du sol",
        "width_pos": "L {w} · {l} du bord gauche · {r} du bord droit",
        "wall_width": "Largeur du mur {w}",
        "elev_item": "{t} : L {w}, de {b} à {tp} du sol, {l} du mur gauche, {r} du mur droit",
        "centre": ", centre à {c}",
        "elev_head": "{name} : L {w}, H {h}",
        "off_wall": "⚠ {a} dépasse du mur",
        "blocks": "⚠ {a} masque {b}",
        "covers_fixture": "⚠ {a} masque {b} (à {v} du sol) — déplacez-le ou vérifiez qu'on peut brancher par le côté",
        "elev_overlap": "⚠ {a} et {b} se chevauchent en élévation (à ignorer si l'un est devant l'autre)",
        "legend_elev": "Unités {u} · hauteurs depuis le sol fini · orange = nouveau · bleu = ouvertures · cadre rouge = prise / interrupteur",
        "no_fixtures": "Les prises / interrupteurs de ce mur ne sont pas visibles sur la photo — à vérifier sur place",
        "done": "Généré : {f}",
    },
    "de": {
        "wall_L": "linke Wand", "wall_R": "rechte Wand", "wall_T": "obere Wand", "wall_B": "untere Wand",
        "room": "Raum", "wall": "Wand",
        "estimated": "Maße aus Fotos geschätzt (ca. ±10–15 %) – vor der Ausführung nachmessen",
        "blocks_door": "⚠ {a} blockiert den Türschwenkbereich",
        "out_of_room": "⚠ {a} ragt aus dem Raum – passt nicht",
        "overlap": "⚠ {a} überschneidet sich mit {b}",
        "gap": "{a} ↔ {b}: {g}",
        "diag": " (diagonal, nächste Ecken)",
        "below": " (unter {m})",
        "legend_plan": "Einheiten {u} · rot = unter {m} · gestrichelter Rahmen = Türschwenkbereich · blau = Fenster · grau gestrichelte Kante = offene Seite (keine Wand) · orange = neues / geprüftes Möbel",
        "elev_title": "{name} Ansicht {w}×{h}",
        "sill": "Brüstung {v} über Boden",
        "bottom": "unten {v}", "top": "oben {v}", "height": "{v} über Boden",
        "width_pos": "B {w} · {l} von links · {r} von rechts",
        "wall_width": "Wandbreite {w}",
        "elev_item": "{t}: B {w}, {b}–{tp} über Boden, {l} von der linken Wand, {r} von der rechten Wand",
        "centre": ", Mitte bei {c}",
        "elev_head": "{name}: B {w}, H {h}",
        "off_wall": "⚠ {a} ragt über die Wand hinaus",
        "blocks": "⚠ {a} verdeckt {b}",
        "covers_fixture": "⚠ {a} verdeckt {b} ({v} über Boden) – verschieben oder prüfen, ob der Stecker seitlich erreichbar ist",
        "elev_overlap": "⚠ {a} und {b} überschneiden sich in der Ansicht (ignorieren, wenn eins vor dem anderen steht)",
        "legend_elev": "Einheiten {u} · Höhen ab fertigem Boden · orange = neu · blau = Öffnungen · roter Rahmen = Steckdose / Schalter",
        "no_fixtures": "Steckdosen / Schalter dieser Wand sind auf dem Foto nicht sichtbar – vor Ort prüfen",
        "done": "Erstellt: {f}",
    },
}

FONT = ("-apple-system, 'PingFang SC', 'Hiragino Sans', 'Apple SD Gothic Neo', "
        "'Noto Sans CJK SC', 'Noto Sans', 'Segoe UI', Helvetica, Arial, sans-serif")


def T(lang, key, **kw):
    table = STRINGS.get(lang) or STRINGS["en"]
    s = table.get(key) or STRINGS["en"][key]
    return s.format(**kw)


def unit_name(units):
    return {"metric": "cm", "imperial": "in / ft", "both": "cm (in)", "taiwan": "公分（台尺）"}.get(units, "cm")


def length(cm, units="metric", big=False):
    """把厘米格式化成显示文字。big=True 用于房间、墙这种大尺寸（英制显示为英尺 + 英寸）。"""
    if units == "metric":
        return f"{cm:.0f}"
    if units == "taiwan":
        # 台湾习惯：大尺寸（房间、墙、床、窗帘）附台尺（1 台尺 = 30.3 公分），小尺寸只写公分，图上不至于太挤
        return f"{cm:.0f}（{cm / 30.3:.1f}尺）" if (big or cm >= 90) else f"{cm:.0f}"
    inches = cm / 2.54
    if big or inches >= 96:
        ft, rem = divmod(round(inches), 12)
        imp = f"{ft}′{rem}″" if rem else f"{ft}′"
    else:
        imp = f"{inches:.0f}″"
    if units == "imperial":
        return imp
    return f"{cm:.0f} ({imp})"


def settings(data, args):
    """语言和单位：命令行参数优先，其次 JSON 里的 lang / units，默认中文、厘米。"""
    lang = getattr(args, "lang", None) or data.get("lang") or "zh"
    units = getattr(args, "units", None) or data.get("units") or "metric"
    if units not in ("metric", "imperial", "both", "taiwan"):
        units = "metric"
    return lang, units
