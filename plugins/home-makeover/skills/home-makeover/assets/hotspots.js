/*
 * 家居改造报告组件（无依赖，离线可用）。一份数据生成整页：
 *
 *   <div class="dm-look"></div>    ① 改造后的大图：每件商品上方浮着一个毛玻璃标签（图标 + 价格 + 短名字，细线连到商品上的小圆点），
 *                                     点标签或商品 → 发光边框 + 其他压暗 + 指引线 + 商品卡片（价格、链接）；点遮罩或按 Esc 收起。
 *                                     左下角"改造前"小卡片：点一下大图切到原图，再点切回。底部胶囊按钮切换方案 / 多款商品
 *                                     （换效果图、商品和合计），右下角全屏。多个房间时，图边上有"下一间 / 上一间"。
 *   <div class="dm-steps"></div>   ② 改造步骤：每一步怎么做、用时、谁做；这一步用到的商品（点了跳到图上那件）、
 *                                  ③ 可以找的服务商；尺寸 / 位置示意图；"复制给师傅"按钮把这一步的文字说明复制出来。
 *   <div class="dm-table"></div>   全部清单（建议放在 <details> 里折叠，不要和上面重复展开）
 *   <span class="dm-total"></span> 当前方案的总价区间；<span class="dm-grand-total"></span> 所有房间合计
 *   <div class="dm-cards"></div>   （可选）商品卡片墙。报告里一般不用：商品已经在图上和步骤里了
 *
 * 页面里放一段数据 <script type="application/json" id="dm-data">{...}</script>，最后引入 <script src="hotspots.js"></script>。
 * 多个房间：每个房间一段 <script type="application/json" class="dm-data" data-room="bedroom">，
 * 这个房间的占位元素也写 data-room="bedroom"。商品编号全页唯一（K1、W1……）。
 *
 * 数据格式：
 * {
 *   "lang": "zh",                     // 界面文字：zh / zh-TW / en / ja / ko / es / fr / de，其他退回 en
 *   "name": "卧室",                   // 可选：房间名。整屋报告里图边上的"下一间 / 上一间"用它
 *   "currency": "¥",                  // "원" / "円" 会自动放在数字后面（24,900원）；其他符号放前面。要强制可写 "currency_after": true
 *   "region": "CN",                   // CN / US / JP / KR / TW：决定多地区店铺（IKEA、Amazon、ニトリ……）跳哪个站
 *   "before": "bedroom.jpg",          // 原图（改造前）
 *   "render": "render-v1.jpg",        // 效果图（改造后）
 *   "items": [ 商品，见下 ],
 *
 *   "looks": [                        // 可选：多个方案 / 同一位置的多款商品，用标签切换对比
 *     {"label": "方案 A：原木"},                                   // 不写 render / items 就用上面的
 *     {"label": "B 款沙发", "render": "render-sofaB.jpg",
 *      "swap": {"S1": {"name": "…", "price": [2999, 2999], "url": "…", "box": [..]}},  // 只改这几件（字段合并）
 *      "add": [ 新增的商品 ], "remove": ["W3"]},
 *     {"label": "方案 C", "render": "render-c.jpg", "items": [ 整套商品 ]}            // 或者给一整套
 *   ],
 *
 *   "steps": [
 *     {
 *       "title": "装窗帘杆",
 *       "who": "diy",                 // diy 自己做 / pro 找师傅 / either 都行
 *       "time": "40 分钟",
 *       "how": "先在墙上标出两个支架的位置……",  // 怎么做（可用 \n 换行）
 *       "dims": ["杆离地 245 cm（离天花 15 cm）", "左右各超出窗框 15 cm"],   // 尺寸和位置，和示意图一致
 *       "tools": "卷尺、铅笔、水平仪",
 *       "check": "杆是水平的，拉帘不卡",
 *       "warn": "墙里可能有电线，打孔前用探测仪",   // 可选：安全提醒
 *       "items": ["W2"],              // 这一步用到的商品 id
 *       "pros": [                     // 可选：可以找的服务商 / 上门服务
 *         {"name": "窗帘上门安装", "store": "58同城", "keyword": "窗帘杆安装 上门", "price": [80, 150], "note": "按米计价"}
 *       ],
 *       "diagram": "step2-curtain.svg"  // 这一步的示意图（elevation.py / floorplan.py --focus 生成）
 *     }
 *   ]
 * }
 *
 * 商品字段：
 *   "id": "W1", "name": "纯色四件套（床裙款）",
 *   "short": "米色床组",              // 图上标签显示的短名字（4–8 个字），不写就用 name，太长会被截断
 *   "icon": "textile",                // 可选：标签图标 sofa / bed / textile / lamp / curtain / rug / art / plant / storage / table / chair / bulb；不写按名字猜
 *   "box": [26, 45, 60, 33],          // 在效果图里的范围：左、上、宽、高（占图宽 / 高的百分比）
 *   "poly": [[7,67],[28,63],[85,80]], // 可选：更贴合的轮廓（多边形顶点，百分比），透视下的地毯、盖毯、绿植用它
 *   "x": 47, "y": 52,                 // 可选：光点位置，不写就放在 box 中心
 *   "size": "1.5m 床", "place": "床上", "qty": 1,
 *   "price": [199, 399],              // 单价低价、高价；单一价格写 [299, 299]
 *   "store": "淘宝", "url": "https://…（核实过的商品页）",
 *   "keyword": "…（没有链接时的搜索关键词）", "search_url": "可选：拼好的当地平台搜索链接",
 *   "in": "可选：装在哪件商品里（如 K13）。写了就不画范围，卡片显示"在 K13 里"",
 *   "image": "可选：商品图", "status": "verified / unverified / keyword", "note": "可选：一句提示"
 * 图里看不见的东西（灯泡、挂钩）不写 box / x / y，只出现在步骤和清单里。
 */
(function () {
  var T = {
    zh: { inside: "在 {id} 里", before: "改造前", after: "改造后", hint: "点图上的标签看价格和链接；左下角的小卡片可以切到改造前", tap: "点图上的标签看价格和链接", full: "全屏", open: "查看商品", search: "去搜索", verified: "已核实", unverified: "未能打开核实", keyword: "搜索关键词", notInRender: "图里没画出来", size: "尺寸", place: "位置", qty: "数量", price: "价格", buy: "购买", item: "物品", total: "合计", copied: "已复制关键词", close: "点空白处关闭", diy: "自己做", pro: "找师傅", either: "自己做或找师傅", time: "用时", dims: "尺寸和位置", tools: "工具", check: "做完检查", uses: "这一步用到", pros: "可以找", copyPro: "复制给师傅", copiedPro: "已复制这一步的说明，可以直接发给师傅", diagram: "示意图（点开看大图）", step: "第 {n} 步", look: "方案" },
    "zh-TW": { inside: "在 {id} 裡", before: "改造前", after: "改造後", hint: "點圖上的標籤看價格和連結；左下角的小卡片可以切到改造前", tap: "點圖上的標籤看價格和連結", full: "全螢幕", open: "查看商品", search: "去搜尋", verified: "已核實", unverified: "未能開啟核實", keyword: "搜尋關鍵字", notInRender: "圖裡沒畫出來", size: "尺寸", place: "位置", qty: "數量", price: "價格", buy: "購買", item: "品項", total: "合計", copied: "已複製關鍵字", close: "點空白處關閉", diy: "自己做", pro: "找師傅", either: "自己做或找師傅", time: "用時", dims: "尺寸和位置", tools: "工具", check: "做完檢查", uses: "這一步用到", pros: "可以找", copyPro: "複製給師傅", copiedPro: "已複製這一步的說明，可以直接傳給師傅", diagram: "示意圖（點開看大圖）", step: "第 {n} 步", look: "方案" },
    en: { inside: "Inside {id}", before: "Before", after: "After", hint: "Tap a tag for its price and link. The small card at the bottom left switches to the before photo", tap: "Tap a tag for its price and link", full: "Full screen", open: "View product", search: "Search", verified: "Verified", unverified: "Couldn't verify", keyword: "Search term", notInRender: "Not shown in the render", size: "Size", place: "Where", qty: "Qty", price: "Price", buy: "Buy", item: "Item", total: "Total", copied: "Search term copied", close: "Tap outside to close", diy: "DIY", pro: "Hire a pro", either: "DIY or pro", time: "Time", dims: "Sizes and positions", tools: "Tools", check: "Check when done", uses: "Used in this step", pros: "Who to hire", copyPro: "Copy for installer", copiedPro: "Step copied. You can send it to your installer", diagram: "Diagram (tap to enlarge)", step: "Step {n}", look: "Option" },
    ja: { inside: "{id} の中", before: "ビフォー", after: "アフター", hint: "タグをタップすると価格とリンクが見られます。左下の小さなカードでビフォーに切り替えられます", tap: "タグをタップすると価格とリンクが見られます", full: "全画面", open: "商品を見る", search: "検索する", verified: "確認済み", unverified: "未確認", keyword: "検索ワード", notInRender: "イメージには未表示", size: "サイズ", place: "置き場所", qty: "数量", price: "価格", buy: "購入", item: "アイテム", total: "合計", copied: "検索ワードをコピーしました", close: "外側をタップで閉じる", diy: "自分でできる", pro: "業者に頼む", either: "自分でも業者でも", time: "目安時間", dims: "サイズと位置", tools: "道具", check: "終わったら確認", uses: "この手順で使うもの", pros: "頼めるところ", copyPro: "業者向けにコピー", copiedPro: "この手順の説明をコピーしました。そのまま業者に送れます", diagram: "図（タップで拡大）", step: "手順 {n}", look: "プラン" },
    ko: { inside: "{id} 안에", before: "바꾸기 전", after: "바꾼 후", hint: "태그를 누르면 가격과 링크가 나와요. 왼쪽 아래 작은 카드로 바꾸기 전 사진을 볼 수 있어요", tap: "태그를 누르면 가격과 링크가 나와요", full: "전체 화면", open: "상품 보기", search: "검색", verified: "확인됨", unverified: "확인 못 함", keyword: "검색어", notInRender: "이미지에 없음", size: "크기", place: "위치", qty: "수량", price: "가격", buy: "구매", item: "품목", total: "합계", copied: "검색어를 복사했어요", close: "바깥을 누르면 닫혀요", diy: "직접 하기", pro: "전문가에게 맡기기", either: "직접 또는 전문가", time: "소요 시간", dims: "치수와 위치", tools: "도구", check: "끝나면 확인", uses: "이 단계에 쓰는 것", pros: "맡길 수 있는 곳", copyPro: "기사님께 보낼 내용 복사", copiedPro: "이 단계 설명을 복사했어요. 그대로 기사님께 보내면 돼요", diagram: "도면 (누르면 크게 보기)", step: "{n}단계", look: "안" },
    es: { inside: "Dentro de {id}", before: "Antes", after: "Después", hint: "Toca una etiqueta para ver precio y enlace. La tarjeta pequeña de abajo a la izquierda muestra el antes", tap: "Toca una etiqueta para ver precio y enlace", full: "Pantalla completa", open: "Ver producto", search: "Buscar", verified: "Verificado", unverified: "No verificado", keyword: "Búsqueda", notInRender: "No aparece en la imagen", size: "Medidas", place: "Dónde", qty: "Cant.", price: "Precio", buy: "Comprar", item: "Artículo", total: "Total", copied: "Búsqueda copiada", close: "Toca fuera para cerrar", diy: "Hazlo tú", pro: "Profesional", either: "Tú o un profesional", time: "Tiempo", dims: "Medidas y posición", tools: "Herramientas", check: "Comprueba al terminar", uses: "En este paso", pros: "A quién contratar", copyPro: "Copiar para el instalador", copiedPro: "Paso copiado para enviarlo al instalador", diagram: "Esquema (toca para ampliar)", step: "Paso {n}", look: "Opción" },
    fr: { inside: "Dans {id}", before: "Avant", after: "Après", hint: "Touchez une étiquette pour voir le prix et le lien. La petite carte en bas à gauche affiche l'avant", tap: "Touchez une étiquette pour voir le prix et le lien", full: "Plein écran", open: "Voir le produit", search: "Rechercher", verified: "Vérifié", unverified: "Non vérifié", keyword: "Recherche", notInRender: "Absent de l'image", size: "Dimensions", place: "Où", qty: "Qté", price: "Prix", buy: "Acheter", item: "Article", total: "Total", copied: "Recherche copiée", close: "Touchez à côté pour fermer", diy: "À faire soi-même", pro: "Faire appel à un pro", either: "Soi-même ou un pro", time: "Durée", dims: "Dimensions et position", tools: "Outils", check: "À vérifier ensuite", uses: "Utilisé à cette étape", pros: "Qui contacter", copyPro: "Copier pour l'artisan", copiedPro: "Étape copiée, à envoyer à l'artisan", diagram: "Schéma (touchez pour agrandir)", step: "Étape {n}", look: "Option" },
    de: { inside: "In {id}", before: "Vorher", after: "Nachher", hint: "Tippe auf ein Etikett für Preis und Link. Die kleine Karte unten links zeigt das Vorher", tap: "Tippe auf ein Etikett für Preis und Link", full: "Vollbild", open: "Zum Produkt", search: "Suchen", verified: "Geprüft", unverified: "Nicht geprüft", keyword: "Suchbegriff", notInRender: "Nicht im Bild", size: "Maße", place: "Wo", qty: "Anz.", price: "Preis", buy: "Kaufen", item: "Artikel", total: "Summe", copied: "Suchbegriff kopiert", close: "Daneben tippen zum Schließen", diy: "Selbst machen", pro: "Profi beauftragen", either: "Selbst oder Profi", time: "Dauer", dims: "Maße und Position", tools: "Werkzeug", check: "Danach prüfen", uses: "In diesem Schritt", pros: "Wen beauftragen", copyPro: "Für Handwerker kopieren", copiedPro: "Schritt kopiert – kann an den Handwerker gehen", diagram: "Skizze (antippen zum Vergrößern)", step: "Schritt {n}", look: "Variante" }
  };

  var css = [
    ".dm-wrap{position:relative;margin:0 auto;border-radius:24px;overflow:hidden;line-height:0;background:#d9d6d1;user-select:none;-webkit-user-select:none;box-shadow:0 20px 50px rgba(40,30,20,.16)}",
    ".dm-wrap>img{width:100%;display:block}",
    ".dm-wrap img.dm-before{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s;pointer-events:none;z-index:1}",
    ".dm-show-before img.dm-before{opacity:1}",
    ".dm-show-before .dm-svg,.dm-show-before .dm-pins,.dm-show-before .dm-pills{opacity:0;pointer-events:none}",
    ".dm-inset{position:absolute;inset:4%;border:2.5px solid rgba(255,255,255,.92);border-radius:26px;pointer-events:none;z-index:2;box-shadow:0 0 18px rgba(0,0,0,.08)}",
    ".dm-pins{position:absolute;inset:0;z-index:4;pointer-events:none;line-height:1.25;transition:opacity .25s}",
    ".dm-active .dm-pins,.dm-active .dm-dock,.dm-active .dm-inset{opacity:0;pointer-events:none}",
    ".dm-stem{position:absolute;width:1.5px;margin-left:-.75px;background:rgba(255,255,255,.9);box-shadow:0 0 3px rgba(0,0,0,.2)}",
    ".dm-dot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px rgba(255,255,255,.28),0 1px 4px rgba(0,0,0,.3)}",
    ".dm-pill{position:absolute;pointer-events:auto;display:flex;align-items:center;gap:9px;padding:5px 16px 5px 5px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(36,30,26,.34);backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);color:#fff;cursor:pointer;white-space:nowrap;font:inherit;text-align:left;box-shadow:0 8px 24px rgba(0,0,0,.14);transition:background .2s,transform .2s}",
    ".dm-pill:hover{background:rgba(36,30,26,.5);transform:translateY(-1px)}",
    ".dm-pill i{flex:none;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.9);color:#2b2622;display:flex;align-items:center;justify-content:center}",
    ".dm-pill i svg{width:17px;height:17px}",
    ".dm-pill small{display:block;font-size:10.5px;opacity:.82;letter-spacing:.02em}",
    ".dm-pill b{display:block;font-size:13px;font-weight:650;max-width:170px;overflow:hidden;text-overflow:ellipsis}",
    ".dm-dock{position:absolute;left:4%;right:4%;bottom:4%;z-index:5;display:flex;align-items:flex-end;justify-content:space-between;gap:10px;padding:0 14px 14px;pointer-events:none;line-height:1.25;transition:opacity .25s}",
    ".dm-dock>*{pointer-events:auto}",
    ".dm-thumbcard{flex:none;width:104px;padding:6px 6px 8px;border:0;border-radius:18px;background:#fff;box-shadow:0 12px 30px rgba(0,0,0,.28);cursor:pointer;font:inherit;font-size:12.5px;font-weight:700;color:#2b2622;position:relative}",
    ".dm-thumbcard::after{content:'';position:absolute;left:50%;bottom:-6px;width:14px;height:14px;margin-left:-7px;background:#fff;transform:rotate(45deg);border-radius:3px}",
    ".dm-thumbcard img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:13px;display:block;margin-bottom:6px}",
    ".dm-thumbcard:hover{transform:translateY(-2px)}",
    ".dm-pills{flex:1;display:flex;gap:6px;flex-wrap:wrap;justify-content:center}",
    ".dm-pills button{border:0;border-radius:999px;padding:8px 16px;font:inherit;font-size:13px;background:rgba(36,30,26,.34);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;cursor:pointer;border:1px solid rgba(255,255,255,.35)}",
    ".dm-pills button.dm-on{background:#fff;color:#2b2622;border-color:#fff}",
    ".dm-tools{flex:none;display:flex;gap:6px}",
    ".dm-round{width:36px;height:36px;border-radius:12px;border:0;background:rgba(255,255,255,.9);color:#2b2622;display:flex;align-items:center;justify-content:center;cursor:pointer}",
    ".dm-round svg{width:17px;height:17px}",
    ".dm-side{position:absolute;z-index:5;top:9%;right:calc(4% + 10px);writing-mode:vertical-rl;border:0;background:none;color:#fff;font:inherit;font-size:13px;letter-spacing:.04em;cursor:pointer;text-shadow:0 1px 4px rgba(0,0,0,.35);line-height:1.2;padding:6px 0}",
    ".dm-side.prev{top:auto;bottom:22%;right:auto;left:calc(4% + 10px);transform:rotate(180deg)}",
    ".dm-active .dm-side{opacity:0;pointer-events:none}",
    ".dm-bar{margin:12px auto 0;max-width:820px;text-align:center;font-size:13px;color:#5f5750;line-height:1.6}",
    ".dm-bar .dm-muted{color:#8a8178}",
    ".dm-look:fullscreen{background:#141210;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2vh}",
    ".dm-look:fullscreen .dm-wrap{width:100%;max-width:calc(92vh * var(--dm-r,1.5))!important}",
    ".dm-look:fullscreen .dm-bar{color:#cfc8c0}",
    "@media (max-width:640px){.dm-wrap{border-radius:16px}.dm-inset{inset:3%;border-width:2px;border-radius:14px}.dm-pill{padding:3px;gap:0}.dm-pill span{display:none}.dm-pill i{width:26px;height:26px}.dm-pill i svg{width:14px;height:14px}.dm-dock{padding:0 8px 8px;gap:6px}.dm-thumbcard{width:66px;padding:4px 4px 5px;border-radius:12px;font-size:11px}.dm-thumbcard img{border-radius:9px;margin-bottom:3px}.dm-pills button{padding:6px 11px;font-size:12px}.dm-round{width:30px;height:30px;border-radius:10px}.dm-side{font-size:11px}}",
    ".dm-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:2}",
    ".dm-veil{fill:rgba(18,14,12,.62);opacity:0;transition:opacity .3s;pointer-events:none}",
    ".dm-active .dm-veil{opacity:1;pointer-events:all;cursor:pointer}",
    ".dm-hit{fill:transparent;cursor:pointer;pointer-events:all}",
    ".dm-glow{fill:none;stroke:#fff;stroke-width:2.5;opacity:0;transition:opacity .2s;filter:drop-shadow(0 0 6px rgba(255,236,200,.95)) drop-shadow(0 0 16px rgba(255,214,160,.75))}",
    ".dm-glow.dm-hover{opacity:.55}",
    ".dm-glow.dm-sel{opacity:1;animation:dm-breathe 2.4s ease-in-out infinite}",
    "@keyframes dm-breathe{0%,100%{stroke-opacity:1}50%{stroke-opacity:.55}}",
    ".dm-lead{stroke:#fff;stroke-width:1.5;fill:none;opacity:0;stroke-dasharray:600;stroke-dashoffset:600;transition:opacity .2s}",
    ".dm-lead.dm-sel{opacity:.95;animation:dm-draw .45s ease-out forwards}",
    ".dm-leadDot{fill:#fff;opacity:0}.dm-leadDot.dm-sel{opacity:1}",
    "@keyframes dm-draw{to{stroke-dashoffset:0}}",
    ".dm-card-pop{position:absolute;z-index:6;width:min(280px,44%);border-radius:20px!important;background:rgba(255,255,255,.97);backdrop-filter:blur(8px);border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.35);line-height:1.45;font-size:13px;color:#2b2622;overflow:hidden;cursor:pointer;opacity:0;transform:translateY(6px) scale(.98);transition:opacity .25s .12s,transform .25s .12s}",
    ".dm-card-pop.dm-in{opacity:1;transform:none}",
    ".dm-card-pop .dm-thumb{width:100%;height:150px;object-fit:contain;background:#f4f0ea;display:block}",
    ".dm-body{padding:12px 14px 14px}",
    ".dm-kicker{font-size:11px;letter-spacing:.06em;color:#9a8f86;text-transform:uppercase;margin-bottom:2px}",
    ".dm-name{font-weight:650;font-size:15px;margin-bottom:3px}",
    ".dm-meta{color:#7a716a}",
    ".dm-price{font-weight:750;font-size:17px;margin-top:6px}",
    ".dm-go{display:flex;justify-content:center;align-items:center;gap:6px;margin-top:10px;background:#2b2622;color:#fff;border-radius:9px;padding:9px;text-decoration:none;font-weight:600}",
    ".dm-go:hover{background:#000}",
    ".dm-tag{display:inline-block;font-size:11px;padding:1px 7px;border-radius:9px;background:#efe7dd;margin-left:5px;vertical-align:2px;font-weight:500}",
    ".dm-tag.dm-warn{background:#fde3d8;color:#c0392b}",
    ".dm-closehint{position:absolute;z-index:3;left:50%;bottom:14px;transform:translateX(-50%);color:rgba(255,255,255,.85);font-size:12px;line-height:1.4;pointer-events:none;opacity:0;transition:opacity .3s}",
    ".dm-active .dm-closehint{opacity:1}",
    "@media (max-width:640px){.dm-card-pop{position:fixed!important;left:12px!important;right:12px;bottom:12px;top:auto!important;width:auto}.dm-lead,.dm-leadDot{display:none}}",
    ".dm-cardgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:10px 0}",
    ".dm-card{background:#fff;border:1px solid #e6dfd6;border-radius:12px;overflow:hidden;cursor:pointer;line-height:1.45;font-size:13px;color:#2b2622;text-decoration:none;display:block}",
    ".dm-card img{width:100%;height:120px;object-fit:contain;background:#f6f3ef;display:block}",
    ".dm-id{display:inline-block;background:#2b2622;color:#fff;border-radius:9px;padding:0 6px;font-size:11px;margin-right:5px;vertical-align:1px}",
    ".dm-tbl{width:100%;border-collapse:collapse;background:#fff;font-size:14px}",
    ".dm-tbl th,.dm-tbl td{border:1px solid #e6dfd6;padding:7px 9px;text-align:left;vertical-align:top}",
    ".dm-tbl th{background:#f3eee8}",
    ".dm-tbl td.n{text-align:right;white-space:nowrap}",
    ".dm-tbl tr.dm-sum td{font-weight:700;background:#f8f4ef}",
    ".dm-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2b2622;color:#fff;padding:8px 14px;border-radius:18px;font-size:13px;z-index:9;opacity:0;transition:opacity .2s;pointer-events:none}",
    // 步骤
    ".dm-steplist{list-style:none;margin:0;padding:0;counter-reset:none}",
    ".dm-step{background:#fff;border:0;border-radius:24px;padding:20px 22px;margin:0 0 14px;box-shadow:0 1px 2px rgba(40,30,20,.04),0 8px 24px rgba(40,30,20,.05)}",
    ".dm-step-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;margin-bottom:8px}",
    ".dm-step-head .dm-n{font-size:12px;color:#fff;background:#2b2622;border-radius:999px;padding:3px 10px;letter-spacing:.03em}",
    ".dm-step-head b{font-size:17px}",
    ".dm-who{font-size:12px;padding:3px 10px;border-radius:999px;background:#e8f0e4;color:#2e6b34}",
    ".dm-who.pro{background:#fde3d8;color:#b03a22}.dm-who.either{background:#efe7dd;color:#7a5a3a}",
    ".dm-time{font-size:13px;color:#7a716a}",
    ".dm-step-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}",
    ".dm-step-grid.one{grid-template-columns:1fr}",
    "@media (max-width:720px){.dm-step-grid{grid-template-columns:1fr;gap:12px}.dm-step{padding:16px 16px 14px;border-radius:20px}.dm-step-head b{font-size:16px;flex-basis:100%;order:2}.dm-step-head .dm-n{order:1}.dm-who,.dm-time{order:3}.dm-chips{flex-direction:column}.dm-chip{width:100%}.dm-fig img{max-height:60vh;object-fit:contain}}",
    ".dm-how{white-space:pre-line;margin:0 0 8px}",
    ".dm-sub{font-size:12px;color:#9a8f86;margin:10px 0 4px;letter-spacing:.03em}",
    ".dm-dims{margin:0;padding-left:18px}.dm-dims li{margin:2px 0}",
    ".dm-small{font-size:13px;color:#5f5750;margin:4px 0}",
    ".dm-warnline{font-size:13px;color:#b03a22;margin:6px 0}",
    ".dm-fig{display:block;border:1px solid #ece7e1;border-radius:18px;overflow:hidden;background:#fff;text-decoration:none;color:#7a716a;font-size:12px;line-height:1.4}",
    ".dm-fig img{width:100%;display:block}",
    ".dm-fig span{display:block;padding:5px 8px;border-top:1px solid #efe9e2}",
    ".dm-chips{display:flex;flex-wrap:wrap;gap:8px}",
    ".dm-chip{display:flex;align-items:center;gap:9px;border:1px solid #ebe6e0;border-radius:999px;padding:5px 16px 5px 5px;background:#f6f4f1;cursor:pointer;font-size:13px;line-height:1.35;color:#2b2622;text-decoration:none;max-width:100%}",
    ".dm-chip:hover{border-color:#b0683a;box-shadow:0 0 0 1px #b0683a}",
    ".dm-chip img{width:38px;height:38px;object-fit:contain;border-radius:50%;background:#fff;flex:none}",
    ".dm-chip .dm-ph{width:38px;height:38px;border-radius:50%;background:#fff;flex:none;display:flex;align-items:center;justify-content:center;font-size:11px;color:#7a5a3a}",
    ".dm-chip b{font-weight:650}.dm-chip em{font-style:normal;color:#7a716a;display:block}",
    ".dm-chip.pro{padding-left:16px}",
    ".dm-step-foot{display:flex;justify-content:flex-end;margin-top:14px}",
    ".dm-copy{border:0;background:#2b2622;color:#fff;border-radius:999px;padding:8px 16px;font:inherit;font-size:13px;cursor:pointer}",
    ".dm-copy:hover{background:#000}"
  ].join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toast(msg) {
    var el = document.querySelector(".dm-toast");
    if (!el) { el = document.createElement("div"); el.className = "dm-toast"; document.body.appendChild(el); }
    el.textContent = msg; el.style.opacity = 1; clearTimeout(el._t); el._t = setTimeout(function () { el.style.opacity = 0; }, 1800);
  }
  function copyText(text, msg) {
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = 0;
      document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) { } ta.remove(); toast(msg);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(msg); }, fallback);
    else fallback();
  }
  var NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  // 没有核实过的商品页时，打开当地平台的搜索结果。优先用数据里写好的 search_url；
  // 否则按店名 + 地区（data.region：CN / US / JP / KR / TW）拼一个；都不认识就用当地搜索引擎。
  var SEARCH = [
    [/淘宝|taobao/i, "https://s.taobao.com/search?q={q}"],
    [/天猫|tmall/i, "https://s.taobao.com/search?q={q}&tab=mall"],
    [/京东|jd\.com|^jd$/i, "https://search.jd.com/Search?keyword={q}&enc=utf-8"],
    [/拼多多|pinduoduo|pdd/i, "https://mobile.yangkeduo.com/search_result.html?search_key={q}"],
    [/抖音|douyin/i, "https://www.douyin.com/search/{q}?type=goods"],
    [/苏宁|suning/i, "https://search.suning.com/{q}/"],
    [/楽天|rakuten/i, { JP: "https://search.rakuten.co.jp/search/mall/{q}/", TW: "https://www.rakuten.com.tw/search/{q}/" }],
    [/yahoo/i, { JP: "https://shopping.yahoo.co.jp/search?p={q}", TW: "https://tw.buy.yahoo.com/search/product?p={q}" }],
    [/ニトリ|nitori|宜得利/i, { JP: "https://www.nitori-net.jp/ec/keyword/{q}/", TW: "https://www.nitori-net.tw/search?keyword={q}" }],
    [/カインズ|cainz/i, "https://www.cainz.com/search/?q={q}"],
    [/lowya/i, "https://www.low-ya.com/goods?keyword={q}"],
    [/unico/i, "https://www.unico-fan.co.jp/search?q={q}"],
    [/francfranc/i, "https://francfranc.com/search?q={q}"],
    [/コーナン|kohnan/i, "https://www.kohnan-eshop.com/shop/goods/search.aspx?keyword={q}"],
    [/오늘의집|ohou/i, "https://ohou.se/search/index?query={q}"],
    [/쿠팡|coupang|酷澎/i, { KR: "https://www.coupang.com/np/search?q={q}", TW: "https://www.tw.coupang.com/search?q={q}" }],
    [/네이버|naver/i, "https://search.shopping.naver.com/search/all?query={q}"],
    [/29cm/i, "https://www.29cm.co.kr/store/search?keyword={q}"],
    [/무신사|musinsa/i, "https://www.musinsa.com/search/goods?keyword={q}"],
    [/다이소|daiso|大創/i, { KR: "https://www.daisomall.co.kr/ssn/search/SearchGoods?searchTerm={q}" }],
    [/까사미아|guud/i, "https://www.guud.com/shop/search?query={q}"],
    [/蝦皮|虾皮|shopee/i, "https://shopee.tw/search?keyword={q}"],
    [/momo/i, "https://www.momoshop.com.tw/search/searchShop.jsp?keyword={q}"],
    [/pchome/i, "https://24h.pchome.com.tw/search/?q={q}"],
    [/特力屋|trplus/i, "https://www.trplus.com.tw/search?q={q}"],
    [/無印|无印|muji/i, { TW: "https://shop.muji.tw/V2/Search?q={q}&shopId=41566", CN: "https://s.taobao.com/search?q=MUJI%20{q}" }],
    [/博客來|books\.com\.tw/i, "https://search.books.com.tw/search/query/key/{q}/cat/all"],
    [/ikea|宜家|이케아/i, { CN: "https://www.ikea.cn/cn/zh/search/?q={q}", US: "https://www.ikea.com/us/en/search/?q={q}", JP: "https://www.ikea.com/jp/ja/search/?q={q}", KR: "https://www.ikea.com/kr/ko/search/?q={q}", TW: "https://www.ikea.com.tw/zh/search?q={q}" }],
    [/amazon|亚马逊|アマゾン/i, { US: "https://www.amazon.com/s?k={q}", JP: "https://www.amazon.co.jp/s?k={q}" }],
    [/wayfair/i, "https://www.wayfair.com/keyword.php?keyword={q}"],
    [/\btarget\b/i, "https://www.target.com/s?searchTerm={q}"],
    [/walmart/i, "https://www.walmart.com/search?q={q}"],
    [/home ?depot/i, "https://www.homedepot.com/s/{q}"],
    [/\blowe'?s\b/i, "https://www.lowes.com/search?searchTerm={q}"],
    [/\barticle\b/i, "https://www.article.com/search?q={q}"],
    [/castlery/i, "https://www.castlery.com/us/search?q={q}"],
    [/burrow/i, "https://burrow.com/search?q={q}"],
    [/west ?elm/i, "https://www.westelm.com/search/results.html?words={q}"],
    [/pottery ?barn/i, "https://www.potterybarn.com/search/results.html?words={q}"],
    [/crate ?(&|and) ?barrel|\bcb2\b/i, "https://www.crateandbarrel.com/search?query={q}"],
    [/ruggable/i, "https://ruggable.com/search?q={q}"],
    [/\betsy\b/i, "https://www.etsy.com/search?q={q}"],
    [/ディノス|dinos/i, "https://www.dinos.co.jp/defaultMall/sitemap/CSfSearchList_001.jsp?KEY_SEARCH={q}"],
    [/ベルメゾン|belle ?maison/i, "https://search.rakuten.co.jp/search/mall/{q}/?sid=bellemaison-interior"],
    [/hitohana/i, "https://hitohana.tokyo/search?q={q}"],
    [/11번가|11st/i, "https://search.11st.co.kr/Search.tmall?kwd={q}"],
    [/g마켓|gmarket/i, "https://www.gmarket.co.kr/n/search?keyword={q}"],
    [/\bssg\b/i, "https://www.ssg.com/search.ssg?target=all&query={q}"],
    [/hola|和樂/i, "https://www.hola.com.tw/search?q={q}"],
    [/振宇/i, "https://www.google.com/search?q=site%3Azhenyu.com.tw+{q}"],
    // 上门服务 / 找师傅：链接格式以 references/stores/ 各地区的"找师傅"为准，没有可用的搜索链接时数据里直接写 url
    [/pro360|達人網/i, "https://www.pro360.com.tw/search?q={q}"],
    [/58同城|58\.com/i, "https://bj.58.com/sou/?key={q}"],   // 默认北京；知道用户城市时在数据里写 search_url，换城市子域名
    [/숨고|soomgo/i, "https://soomgo.com/search/pro?keyword={q}"],
    [/당근|daangn/i, "https://www.daangn.com/kr/search/local-profile/?q={q}"]
  ];
  var GOOGLE = { CN: "https://www.baidu.com/s?wd={q}", JP: "https://www.google.co.jp/search?q={q}", KR: "https://www.google.co.kr/search?q={q}", TW: "https://www.google.com.tw/search?q={q}", US: "https://www.google.com/search?q={q}" };


  // 商品标签上的线条小图标：数据里可写 "icon"，不写就按名字猜
  var P = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; };
  var ICON = {
    sofa: P('<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M3 11a2 2 0 0 1 2 2v2h14v-2a2 2 0 1 1 2 2v3H3v-3a2 2 0 0 1 0-4z"/><path d="M6 18v2M18 18v2"/>'),
    bed: P('<path d="M3 18V7M3 13h18v5M21 18v-3a3 3 0 0 0-3-3h-8v1"/><rect x="5" y="9" width="4" height="3" rx="1"/><path d="M3 18v2M21 18v2"/>'),
    textile: P('<path d="M4 6h16v12H4z"/><path d="M4 10h16M8 6v12"/>'),
    lamp: P('<path d="M8 3h8l3 8H5z"/><path d="M12 11v7M8 21h8M12 18v3"/>'),
    curtain: P('<path d="M3 4h18"/><path d="M5 4c0 6 1 11 4 16H5zM19 4c0 6-1 11-4 16h4z"/>'),
    rug: P('<rect x="4" y="6" width="16" height="12" rx="1.5"/><path d="M4 9h16M4 15h16M2 8v8M22 8v8"/>'),
    art: P('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 16l5-5 4 4 3-3 4 4"/><circle cx="15" cy="9" r="1.5"/>'),
    plant: P('<path d="M7 15h10l-1.5 6h-7z"/><path d="M12 15V9M12 9c0-3 2-5 5-5 0 3-2 5-5 5zM12 11c0-2.5-1.8-4.5-4.5-4.5 0 2.5 1.8 4.5 4.5 4.5z"/>'),
    storage: P('<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 12.5h16M10 9h4M10 16h4"/>'),
    table: P('<path d="M3 9h18M5 9v10M19 9v10M7 13h10"/>'),
    chair: P('<path d="M7 3v9h10V3M6 12h12v3H6zM7 15v6M17 15v6"/>'),
    bulb: P('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.5.4.5 1 .5 1.6V16h6v-.5c0-.6 0-1.2.5-1.6A6 6 0 0 0 12 3z"/>'),
    tag: P('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>'),
    full: P('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')
  };
  var GUESS = [
    ["bulb", /灯泡|燈泡|bulb|電球|전구/i],
    ["textile", /被|枕|床包|床品|四件套|床组|床組|毯|桌布|桌巾|blanket|throw|duvet|pillow|cushion|sheet|bedding|tablecloth|クッション|布団|カバー|ブランケット|クロス|ラグケット|이불|쿠션|담요|침구|테이블보|블랭킷/i],
    ["curtain", /窗帘|窗簾|curtain|blind|drape|カーテン|커튼|블라인드/i],
    ["sofa", /沙发|沙發|sofa|couch|ソファ|소파/i],
    ["bed", /床|bed|ベッド|침대/i],
    ["lamp", /灯|燈|lamp|light|ランプ|照明|조명|스탠드/i],
    ["rug", /地毯|地垫|rug|carpet|mat\b|ラグ|러그|매트/i],
    ["art", /画|畫|poster|print|frame|art|ポスター|フレーム|액자|그림|포스터/i],
    ["plant", /植物|绿植|綠植|plant|観葉|グリーン|식물|화분/i],
    ["storage", /收纳|收納|储物|box|basket|shelf|cabinet|架|柜|櫃|棚|ラック|수납|선반|바구니/i],
    ["table", /桌|几|table|desk|テーブル|デスク|테이블|책상/i],
    ["chair", /椅|chair|stool|チェア|スツール|의자/i]
  ];
  function iconFor(it) {
    if (it.icon && ICON[it.icon]) return ICON[it.icon];
    var n = (it.name || "") + " " + (it.short || "");
    for (var i = 0; i < GUESS.length; i++) if (GUESS[i][1].test(n)) return ICON[GUESS[i][0]];
    return ICON.tag;
  }
  var allFrames = [];   // 多个房间时，图右侧显示"下一间"，左侧"上一间"
  var nodes = Array.prototype.slice.call(document.querySelectorAll("script#dm-data, script.dm-data"));
  var grand = { lo: 0, hi: 0, cur: "", rooms: [] };

  nodes.forEach(function (node) {
    var data;
    try { data = JSON.parse(node.textContent); } catch (e) { console.error("dm-data JSON 有误", e); return; }
    var t = T[data.lang] || T.en, cur = data.currency || "", region = (data.region || "").toUpperCase();
    // 中日文用全角冒号和括号，其他语言用半角（韩文、英文里全角符号很扎眼）
    var cjk = /^(zh|ja)/.test(data.lang || ""), C = cjk ? "：" : ": ", PO = cjk ? "（" : " (", PC = cjk ? "）" : ")";
    grand.cur = cur;
    var room = node.getAttribute("data-room");
    function pick(sel) { return document.querySelectorAll(room ? sel + '[data-room="' + room + '"]' : sel + ":not([data-room])"); }
    var after = data.currency_after != null ? !!data.currency_after : /^(원|円|元|만원)$/.test(cur);
    grand.after = after;
    function money(v) { var n = Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 }); return after ? n + cur : cur + n; }
    function range(lo, hi) { return lo === hi ? money(lo) : money(lo) + "–" + money(hi); }

    // ===== 方案（looks）=====
    var base = data.items || [];
    function clone(o) { return JSON.parse(JSON.stringify(o)); }
    var looks = (data.looks && data.looks.length ? data.looks : [{}]).map(function (lk) {
      var items;
      if (lk.items) items = lk.items;
      else {
        items = clone(base);
        var rm = lk.remove || [];
        items = items.filter(function (it) { return rm.indexOf(it.id) < 0; });
        if (lk.swap) items = items.map(function (it) { var s = lk.swap[it.id]; if (!s) return it; for (var k in s) it[k] = s[k]; return it; });
        if (lk.add) items = items.concat(lk.add);
      }
      return { label: lk.label || "", note: lk.note || "", render: lk.render || data.render, items: items };
    });
    var state = { look: 0 };
    function items() { return looks[state.look].items; }
    function itemById(id) { var a = items(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; }
    function totals(arr) {
      var lo = 0, hi = 0;
      arr.forEach(function (it) { var p = it.price || [], q = it.qty || 1; if (p.length) { lo += p[0] * q; hi += (p[1] == null ? p[0] : p[1]) * q; } });
      return { lo: lo, hi: hi };
    }
    function priceText(it) {
      var p = it.price || []; if (!p.length) return "";
      var q = it.qty || 1; return range(p[0] * q, (p[1] == null ? p[0] : p[1]) * q);
    }
    function tag(it) {
      if (it.status === "verified") return '<span class="dm-tag">' + t.verified + "</span>";
      if (it.status === "unverified") return '<span class="dm-tag dm-warn">' + t.unverified + "</span>";
      if (it.status === "keyword" || !it.url) return '<span class="dm-tag">' + t.keyword + "</span>";
      return "";
    }
    function searchUrl(it) {
      if (it.search_url) return it.search_url;
      var q = encodeURIComponent(it.keyword || it.name), s = it.store || "";
      // 店名里可能同时出现两个品牌（"PChome（NITORI 官方館）"）：取在店名里最先出现的那个
      var best = null, bestPos = Infinity;
      for (var i = 0; i < SEARCH.length; i++) {
        var m = SEARCH[i][0].exec(s);
        if (m && m.index < bestPos) { best = SEARCH[i][1]; bestPos = m.index; }
      }
      var u = best;
      // 多地区的店：用户所在地区没有这家的站点时，不要跳到别国的站，改用当地搜索引擎
      if (u && typeof u === "object") u = u[region] || null;
      if (!u) return (GOOGLE[region] || GOOGLE.US).replace("{q}", encodeURIComponent((s ? s + " " : "") + (it.keyword || it.name)));
      return u.replace("{q}", q);
    }
    function target(it) { return it.url || searchUrl(it); }
    function copyKeyword(it) { if (!it.url && it.keyword) copyText(it.keyword, t.copied); }
    function cardBody(it) {
      var meta = [it.size, it.store].filter(Boolean).map(esc).join(" · ");
      return (it.image ? '<img class="dm-thumb" src="' + esc(it.image) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : "") +
        '<div class="dm-body"><div class="dm-kicker">' + esc(it.id) + (it.place ? " · " + esc(it.place) : "") + "</div>" +
        '<div class="dm-name">' + esc(it.name) + tag(it) + "</div>" +
        (meta ? '<div class="dm-meta">' + meta + "</div>" : "") +
        (it.note ? '<div class="dm-meta">' + esc(it.note) + "</div>" : "") +
        '<div class="dm-price">' + priceText(it) + "</div>";
    }
    function polyPts(it) { return it.poly && it.poly.length > 2 ? it.poly.map(function (p) { return p[0] + "," + p[1]; }).join(" ") : null; }
    function boxOf(it) {
      if (it.poly && it.poly.length > 2 && !(it.box && it.box.length === 4)) {
        var xs = it.poly.map(function (p) { return p[0]; }), ys = it.poly.map(function (p) { return p[1]; });
        var x0 = Math.min.apply(0, xs), y0 = Math.min.apply(0, ys);
        return [x0, y0, Math.max.apply(0, xs) - x0, Math.max.apply(0, ys) - y0];
      }
      if (it.box && it.box.length === 4) return it.box;
      if (it.x != null && it.y != null) return [it.x - 4, it.y - 4, 8, 8];
      return null;
    }

    var viewers = [];   // 每个 .dm-look 一个，切方案时重画
    var listeners = []; // 切方案时要刷新的其他部分（步骤、清单、合计）
    function setLook(i) {
      state.look = i;
      viewers.forEach(function (v) { v.redraw(); });
      listeners.forEach(function (f) { f(); });
    }

    // ===== ① 改造后的大图（可点）+ 左下角"改造前"小卡片 =====
    pick(".dm-look").forEach(function (box) {
      var wrap = document.createElement("div"); wrap.className = "dm-wrap";
      box.appendChild(wrap);
      var after = document.createElement("img"); after.className = "dm-after"; after.alt = "";
      wrap.appendChild(after);
      // 竖图不要占满好几屏：按图片比例限制宽度，整张图高度不超过屏幕的 82%
      after.addEventListener("load", function () {
        if (after.naturalWidth && after.naturalHeight) {
          var r = (after.naturalWidth / after.naturalHeight).toFixed(4);
          wrap.style.setProperty("--dm-r", r);
          wrap.style.maxWidth = "calc(82vh * " + r + ")";
        }
        layoutPins();
      });
      var before = null;
      if (data.before) { before = document.createElement("img"); before.className = "dm-before"; before.alt = ""; before.src = data.before; wrap.appendChild(before); }
      var inset = document.createElement("div"); inset.className = "dm-inset"; wrap.appendChild(inset);

      var svg = svgEl("svg", { "class": "dm-svg", viewBox: "0 0 100 100", preserveAspectRatio: "none" });
      wrap.appendChild(svg);
      var pinLayer = document.createElement("div"); pinLayer.className = "dm-pins"; wrap.appendChild(pinLayer);
      var hint = document.createElement("div"); hint.className = "dm-closehint"; hint.textContent = t.close; wrap.appendChild(hint);

      // 底部：改造前小卡片 · 方案切换 · 全屏
      var dock = document.createElement("div"); dock.className = "dm-dock"; wrap.appendChild(dock);
      var thumbCard = null;
      if (data.before) {
        thumbCard = document.createElement("button"); thumbCard.type = "button"; thumbCard.className = "dm-thumbcard";
        thumbCard.innerHTML = '<img alt=""><span></span>';
        thumbCard.addEventListener("click", function (e) { e.stopPropagation(); close(); wrap.classList.toggle("dm-show-before"); syncThumb(); });
        dock.appendChild(thumbCard);
      } else dock.appendChild(document.createElement("span"));
      function syncThumb() {
        if (!thumbCard) return;
        var showingBefore = wrap.classList.contains("dm-show-before");
        thumbCard.querySelector("img").src = showingBefore ? looks[state.look].render : data.before;
        thumbCard.querySelector("span").textContent = showingBefore ? t.after : t.before;
      }
      var pills = document.createElement("div"); pills.className = "dm-pills"; dock.appendChild(pills);
      if (looks.length > 1) {
        looks.forEach(function (lk, i) {
          var b = document.createElement("button"); b.type = "button";
          b.textContent = lk.label || t.look + " " + (i + 1);
          b.addEventListener("click", function (e) { e.stopPropagation(); wrap.classList.remove("dm-show-before"); setLook(i); });
          pills.appendChild(b);
        });
        listeners.push(function () { Array.prototype.forEach.call(pills.children, function (b, i) { b.classList.toggle("dm-on", i === state.look); }); });
      }
      var tools = document.createElement("div"); tools.className = "dm-tools"; dock.appendChild(tools);
      if (document.fullscreenEnabled) {
        var fs = document.createElement("button"); fs.type = "button"; fs.className = "dm-round"; fs.title = t.full;
        fs.innerHTML = ICON.full;
        fs.addEventListener("click", function (e) {
          e.stopPropagation();
          if (document.fullscreenElement) document.exitFullscreen(); else box.requestFullscreen && box.requestFullscreen();
        });
        tools.appendChild(fs);
        document.addEventListener("fullscreenchange", function () { setTimeout(function () { layoutPins(); if (current) { var id = current; current = null; open(itemById(id)); } }, 120); });
      }
      allFrames.push({ wrap: wrap, name: data.name || "" });

      var bar = document.createElement("div"); bar.className = "dm-bar"; box.appendChild(bar);
      listeners.push(function () {
        var lk = looks[state.look], tt = totals(lk.items);
        bar.innerHTML = (looks.length > 1 ? "<b>" + esc(lk.label || "") + "</b> · " + range(tt.lo, tt.hi) + (lk.note ? " · " + esc(lk.note) : "") + "<br>" : "") +
          '<span class="dm-muted">' + (data.before ? t.hint : t.tap) + "</span>";
      });

      // 商品标签：毛玻璃小胶囊（图标 + 价格 + 名字），一根细线连到商品上的小圆点
      var pins = [];
      function layoutPins() {
        var W = wrap.clientWidth, H = wrap.clientHeight;
        if (!W || !H) return;
        var placed = [];
        var mobile = W < 520;
        pins.slice().sort(function (p, q) { return p.ay - q.ay; }).forEach(function (p) {
          var ax = p.ax / 100 * W, ay = p.ay / 100 * H;
          var pw = p.pill.offsetWidth, ph = p.pill.offsetHeight;
          var stem = mobile ? 18 : 30, dir = -1, ok = false, left, top;
          for (var k = 0; k < 8 && !ok; k++) {
            dir = k < 4 ? -1 : 1;
            var st = stem + (k % 4) * (ph + 6);
            left = Math.max(8, Math.min(W - pw - 8, ax - pw / 2));
            top = dir < 0 ? ay - st - ph : ay + st;
            if (top < 8 || top + ph > H - 8) continue;
            ok = !placed.some(function (r) { return left < r[2] + 6 && left + pw > r[0] - 6 && top < r[3] + 4 && top + ph > r[1] - 4; });
          }
          if (!ok) { left = Math.max(8, Math.min(W - pw - 8, ax - pw / 2)); top = Math.max(8, ay - stem - ph); }
          placed.push([left, top, left + pw, top + ph]);
          p.pill.style.left = left + "px"; p.pill.style.top = top + "px";
          var y1 = top + ph > ay ? ay : top + ph, y2 = top + ph > ay ? top : ay;
          p.stem.style.left = ax + "px"; p.stem.style.top = Math.min(y1, y2) + "px"; p.stem.style.height = Math.abs(y2 - y1) + "px";
          p.dot.style.left = ax + "px"; p.dot.style.top = ay + "px";
        });
      }
      window.addEventListener("resize", layoutPins);

      var pop = null, current = null, glows = {}, hole, holePoly, veil, lead, leadDot;
      function close() {
        wrap.classList.remove("dm-active"); current = null;
        Object.keys(glows).forEach(function (k) { glows[k].classList.remove("dm-sel"); });
        if (lead) { lead.classList.remove("dm-sel"); leadDot.classList.remove("dm-sel"); }
        if (pop) { var p = pop; p.classList.remove("dm-in"); setTimeout(function () { p.remove(); }, 250); pop = null; }
      }
      function open(it) {
        if (!it || !boxOf(it)) return;
        if (current === it.id) { close(); return; }
        close();
        wrap.classList.remove("dm-show-before"); syncThumb();
        var b0 = boxOf(it);
        current = it.id;
        var b = b0, pad = 1.2, pp = polyPts(it);
        if (pp) { holePoly.setAttribute("points", pp); hole.setAttribute("width", 0); hole.setAttribute("height", 0); }
        else {
          holePoly.setAttribute("points", "");
          hole.setAttribute("x", b[0] - pad); hole.setAttribute("y", b[1] - pad);
          hole.setAttribute("width", b[2] + 2 * pad); hole.setAttribute("height", b[3] + 2 * pad);
        }
        wrap.classList.add("dm-active");
        glows[it.id].classList.add("dm-sel");

        pop = document.createElement("div"); pop.className = "dm-card-pop";
        pop.innerHTML = cardBody(it) + '<a class="dm-go" href="' + esc(target(it)) + '" target="_blank" rel="noopener">' + (it.url ? t.open : t.search) + " <span>→</span></a></div>";
        pop.addEventListener("click", function (ev) { ev.stopPropagation(); copyKeyword(it); if (ev.target.closest("a")) return; window.open(target(it), "_blank", "noopener"); });
        wrap.appendChild(pop);

        // 卡片放在不挡住这件东西的地方：优先左右两侧，放不下就上方或下方；指引线从商品边缘拐一下连到卡片
        var W = wrap.clientWidth, H = wrap.clientHeight;
        var cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
        var cardW = pop.offsetWidth / W * 100, cardH = pop.offsetHeight / H * 100, gap = 4;
        var clampY = function (y) { return Math.max(3, Math.min(97 - cardH, y)); };
        var clampX = function (x) { return Math.max(3, Math.min(97 - cardW, x)); };
        var spots = [];
        if (b[0] + b[2] + gap + cardW <= 97) spots.push({ side: "right", x: b[0] + b[2] + gap, y: clampY(cy - cardH / 2) });
        if (b[0] - gap - cardW >= 3) spots.push({ side: "left", x: b[0] - gap - cardW, y: clampY(cy - cardH / 2) });
        if (b[1] - gap - cardH >= 3) spots.push({ side: "top", x: clampX(cx - cardW / 2), y: b[1] - gap - cardH });
        if (b[1] + b[3] + gap + cardH <= 97) spots.push({ side: "bottom", x: clampX(cx - cardW / 2), y: b[1] + b[3] + gap });
        if (!spots.length) spots.push({ side: cx < 50 ? "right" : "left", x: cx < 50 ? 97 - cardW : 3, y: cy < 50 ? 97 - cardH : 3 });
        var s = spots.filter(function (p) { return p.side === "right" || p.side === "left"; })
          .sort(function (p, q) { return Math.abs(p.x + cardW / 2 - 50) - Math.abs(q.x + cardW / 2 - 50); })[0] || spots[0];
        var cardX = s.x, cardY = s.y;
        pop.style.left = cardX + "%"; pop.style.top = cardY + "%";
        var sx, sy, ex, ey, horiz = s.side === "right" || s.side === "left";
        if (horiz) {
          sx = s.side === "right" ? b[0] + b[2] : b[0];
          sy = it.y != null ? it.y : Math.max(b[1] + 2, Math.min(b[1] + b[3] - 2, cy));
          if (it.x != null) sx = s.side === "right" ? Math.min(b[0] + b[2], it.x + 3) : Math.max(b[0], it.x - 3);
          ex = s.side === "right" ? cardX : cardX + cardW;
          ey = Math.max(cardY + 4, Math.min(cardY + cardH - 4, sy));
        } else {
          sx = it.x != null ? it.x : cx;
          sy = it.y != null ? it.y : (s.side === "top" ? b[1] : b[1] + b[3]);
          ex = Math.max(cardX + 4, Math.min(cardX + cardW - 4, sx));
          ey = s.side === "top" ? cardY + cardH : cardY;
        }
        if (horiz) { var mx = sx + (ex - sx) * 0.45; lead.setAttribute("points", sx + "," + sy + " " + mx + "," + sy + " " + mx + "," + ey + " " + ex + "," + ey); }
        else { var my = sy + (ey - sy) * 0.45; lead.setAttribute("points", sx + "," + sy + " " + sx + "," + my + " " + ex + "," + my + " " + ex + "," + ey); }
        var ratio = H / W;
        leadDot.setAttribute("cx", sx); leadDot.setAttribute("cy", sy); leadDot.setAttribute("r", 0.55);
        leadDot.setAttribute("transform", "translate(" + sx + "," + sy + ") scale(" + ratio + ",1) translate(" + (-sx) + "," + (-sy) + ")");
        requestAnimationFrame(function () { pop.classList.add("dm-in"); lead.classList.add("dm-sel"); leadDot.classList.add("dm-sel"); });
      }

      function redraw() {
        close();
        after.src = looks[state.look].render;
        while (svg.firstChild) svg.removeChild(svg.firstChild);
        pinLayer.innerHTML = ""; pins = [];
        glows = {};
        var maskId = "dm-mask-" + Math.random().toString(36).slice(2);
        var defs = svgEl("defs", {}), mask = svgEl("mask", { id: maskId });
        mask.appendChild(svgEl("rect", { x: 0, y: 0, width: 100, height: 100, fill: "#fff" }));
        hole = svgEl("rect", { x: 0, y: 0, width: 0, height: 0, rx: 1.2, ry: 1.2, fill: "#000" });
        holePoly = svgEl("polygon", { points: "", fill: "#000", stroke: "#000", "stroke-width": 1.6, "stroke-linejoin": "round" });
        mask.appendChild(hole); mask.appendChild(holePoly); defs.appendChild(mask); svg.appendChild(defs);
        veil = svgEl("rect", { "class": "dm-veil", x: 0, y: 0, width: 100, height: 100, mask: "url(#" + maskId + ")" });
        var visible = items().filter(function (it) { return boxOf(it); });
        // 先放大的、后放小的：小件在上层，点击时优先（床上的腰枕、被子上的盖毯）
        visible.slice().sort(function (a, b) { var A = boxOf(a), B = boxOf(b); return B[2] * B[3] - A[2] * A[3]; }).forEach(function (it) {
          var b = boxOf(it), pp = polyPts(it);
          var hit = pp ? svgEl("polygon", { "class": "dm-hit", points: pp }) : svgEl("rect", { "class": "dm-hit", x: b[0], y: b[1], width: b[2], height: b[3] });
          hit.addEventListener("mouseenter", function () { if (!current) glows[it.id].classList.add("dm-hover"); });
          hit.addEventListener("mouseleave", function () { glows[it.id].classList.remove("dm-hover"); });
          hit.addEventListener("click", function (e) { e.stopPropagation(); glows[it.id].classList.remove("dm-hover"); open(it); });
          svg.appendChild(hit);
        });
        svg.appendChild(veil);
        visible.forEach(function (it) {
          var b = boxOf(it), pp = polyPts(it);
          var g = pp ? svgEl("polygon", { "class": "dm-glow", points: pp, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" })
            : svgEl("rect", { "class": "dm-glow", x: b[0], y: b[1], width: b[2], height: b[3], rx: 1.2, ry: 1.2, "vector-effect": "non-scaling-stroke" });
          glows[it.id] = g; svg.appendChild(g);
          var stem = document.createElement("span"); stem.className = "dm-stem";
          var dot = document.createElement("span"); dot.className = "dm-dot";
          var pill = document.createElement("button"); pill.type = "button"; pill.className = "dm-pill";
          pill.innerHTML = "<i>" + iconFor(it) + "</i><span><small>" + (priceText(it) || esc(it.store || "")) + "</small><b>" + esc(it.short || it.name) + "</b></span>";
          pill.addEventListener("click", function (e) { e.stopPropagation(); open(it); });
          pill.addEventListener("mouseenter", function () { if (!current) glows[it.id].classList.add("dm-hover"); });
          pill.addEventListener("mouseleave", function () { glows[it.id].classList.remove("dm-hover"); });
          pinLayer.appendChild(stem); pinLayer.appendChild(dot); pinLayer.appendChild(pill);
          pins.push({ ax: it.x != null ? it.x : b[0] + b[2] / 2, ay: it.y != null ? it.y : b[1] + b[3] / 2, pill: pill, stem: stem, dot: dot });
        });
        syncThumb();
        requestAnimationFrame(layoutPins);
        lead = svgEl("polyline", { "class": "dm-lead", points: "", "vector-effect": "non-scaling-stroke" });
        leadDot = svgEl("circle", { "class": "dm-leadDot", cx: 0, cy: 0, r: 0.6 });
        svg.appendChild(lead); svg.appendChild(leadDot);
        veil.addEventListener("click", function (e) { e.stopPropagation(); close(); });
      }
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
      window.addEventListener("resize", function () { if (current) { var id = current; current = null; open(itemById(id)); } });
      viewers.push({ redraw: redraw, open: function (id) { wrap.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(function () { open(itemById(id)); }, 350); } });
    });

    // ===== ②③ 步骤：做法、用到的商品、服务商、示意图 =====
    function stepText(s, n) {
      var lines = [t.step.replace("{n}", n) + C + (s.title || "")];
      if (s.time) lines.push(t.time + C + s.time);
      if (s.how) lines.push(s.how);
      if (s.dims && s.dims.length) { lines.push(t.dims + C); s.dims.forEach(function (d) { lines.push("· " + d); }); }
      var used = (s.items || []).map(itemById).filter(Boolean);
      if (used.length) { lines.push(t.uses + C); used.forEach(function (it) { lines.push("· " + it.name + (it.size ? PO + it.size + PC : "") + (it.qty > 1 ? " ×" + it.qty : "")); }); }
      if (s.check) lines.push(t.check + C + s.check);
      if (s.warn) lines.push(s.warn);
      return lines.join("\n");
    }
    pick(".dm-steps").forEach(function (box) {
      function draw() {
        var steps = data.steps || [];
        var ol = document.createElement("ol"); ol.className = "dm-steplist";
        steps.forEach(function (s, i) {
          var li = document.createElement("li"); li.className = "dm-step";
          var who = s.who === "pro" ? "pro" : s.who === "either" ? "either" : "diy";
          var head = '<div class="dm-step-head"><span class="dm-n">' + esc(t.step.replace("{n}", i + 1)) + "</span><b>" + esc(s.title) + "</b>" +
            '<span class="dm-who ' + who + '">' + t[who] + "</span>" + (s.time ? '<span class="dm-time">' + t.time + " " + esc(s.time) + "</span>" : "") + "</div>";
          var left = (s.how ? '<p class="dm-how">' + esc(s.how) + "</p>" : "") +
            (s.dims && s.dims.length ? '<div class="dm-sub">' + t.dims + '</div><ul class="dm-dims">' + s.dims.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" : "") +
            (s.tools ? '<div class="dm-small">' + t.tools + C + esc(s.tools) + "</div>" : "") +
            (s.check ? '<div class="dm-small">' + t.check + C + esc(s.check) + "</div>" : "") +
            (s.warn ? '<div class="dm-warnline">⚠ ' + esc(s.warn) + "</div>" : "");
          var right = s.diagram ? '<a class="dm-fig" href="' + esc(s.diagram) + '" target="_blank" rel="noopener"><img src="' + esc(s.diagram) + '" alt="" loading="lazy"><span>' + t.diagram + "</span></a>" : "";
          li.innerHTML = head + '<div class="dm-step-grid' + (right ? "" : " one") + '"><div>' + left + "</div>" + (right ? "<div>" + right + "</div>" : "") + "</div>";
          var used = (s.items || []).map(itemById).filter(Boolean);
          if (used.length) {
            var sub = document.createElement("div"); sub.className = "dm-sub"; sub.textContent = t.uses; li.appendChild(sub);
            var chips = document.createElement("div"); chips.className = "dm-chips";
            used.forEach(function (it) {
              var c = document.createElement("a"); c.className = "dm-chip"; c.href = target(it); c.target = "_blank"; c.rel = "noopener";
              c.innerHTML = (it.image ? '<img src="' + esc(it.image) + '" alt="" loading="lazy" onerror="this.outerHTML=\'<span class=dm-ph>' + esc(it.id) + '</span>\'">' : '<span class="dm-ph">' + esc(it.id) + "</span>") +
                "<span><b>" + esc(it.name) + "</b><em>" + [priceText(it), it.store].filter(Boolean).map(esc).join(" · ") + "</em></span>";
              c.addEventListener("click", function (e) {
                // 图上有这件东西：跳到图上点亮它（卡片里再去买）；图上没有：直接打开商品页
                if (boxOf(it) && viewers.length) { e.preventDefault(); viewers[0].open(it.id); }
                else copyKeyword(it);
              });
              chips.appendChild(c);
            });
            li.appendChild(chips);
          }
          if (s.pros && s.pros.length) {
            var sub2 = document.createElement("div"); sub2.className = "dm-sub"; sub2.textContent = t.pros; li.appendChild(sub2);
            var pc = document.createElement("div"); pc.className = "dm-chips";
            s.pros.forEach(function (p) {
              var a = document.createElement("a"); a.className = "dm-chip pro"; a.href = target(p); a.target = "_blank"; a.rel = "noopener";
              var pr = p.price && p.price.length ? range(p.price[0], p.price[1] == null ? p.price[0] : p.price[1]) : "";
              a.innerHTML = "<span><b>" + esc(p.name) + "</b><em>" + [p.store, pr, p.note].filter(Boolean).map(esc).join(" · ") + "</em></span>";
              a.addEventListener("click", function () { copyKeyword(p); });
              pc.appendChild(a);
            });
            li.appendChild(pc);
          }
          var btn = document.createElement("button"); btn.type = "button"; btn.className = "dm-copy"; btn.textContent = t.copyPro;
          btn.addEventListener("click", function () { copyText(stepText(s, i + 1), t.copiedPro); });
          var foot = document.createElement("div"); foot.className = "dm-step-foot"; foot.appendChild(btn);
          li.appendChild(foot);
          ol.appendChild(li);
        });
        box.innerHTML = ""; box.appendChild(ol);
      }
      draw(); listeners.push(draw);
    });

    // ===== 卡片墙（可选）=====
    pick(".dm-cards").forEach(function (box) {
      function draw() {
        var g = document.createElement("div"); g.className = "dm-cardgrid";
        items().forEach(function (it) {
          var a = document.createElement("a"); a.className = "dm-card"; a.href = target(it); a.target = "_blank"; a.rel = "noopener";
          a.innerHTML = cardBody(it) + (boxOf(it) ? "" : '<div class="dm-meta">' + (it["in"] ? t.inside.replace("{id}", it["in"]) : t.notInRender) + "</div>") + "</div>";
          a.addEventListener("click", function () { copyKeyword(it); });
          g.appendChild(a);
        });
        box.innerHTML = ""; box.appendChild(g);
      }
      draw(); listeners.push(draw);
    });

    // ===== 清单表 + 合计 =====
    pick(".dm-table").forEach(function (box) {
      function draw() {
        var tt = totals(items());
        var rows = items().map(function (it) {
          var buy = '<a href="' + esc(target(it)) + '" target="_blank" rel="noopener">' + esc(it.url ? (it.store || t.open) : (it.keyword || it.name)) + "</a>";
          return "<tr><td>" + esc(it.id) + "</td><td>" + esc(it.name) + tag(it) + "</td><td>" + esc(it.size) + "</td><td>" + esc(it.place) +
            '</td><td class="n">' + (it.qty || 1) + '</td><td class="n">' + priceText(it) + "</td><td>" + buy + "</td></tr>";
        }).join("");
        box.innerHTML = '<table class="dm-tbl"><tr><th>#</th><th>' + t.item + "</th><th>" + t.size + "</th><th>" + t.place + '</th><th class="n">' + t.qty +
          '</th><th class="n">' + t.price + "</th><th>" + t.buy + "</th></tr>" + rows +
          '<tr class="dm-sum"><td colspan="5">' + t.total + '</td><td class="n">' + range(tt.lo, tt.hi) + "</td><td></td></tr></table>";
        box.querySelectorAll("a").forEach(function (a, i) { a.addEventListener("click", function () { copyKeyword(items()[i]); }); });
      }
      draw(); listeners.push(draw);
    });
    function drawTotal() { var tt = totals(items()); pick(".dm-total").forEach(function (el) { el.textContent = range(tt.lo, tt.hi); }); }
    drawTotal(); listeners.push(drawTotal);

    var entry = { totals: function () { return totals(items()); } };
    grand.rooms.push(entry);
    listeners.push(drawGrand);

    viewers.forEach(function (v) { v.redraw(); });
    listeners.forEach(function (f) { f(); });
  });

  if (allFrames.length > 1) allFrames.forEach(function (f, i) {
    [[i + 1, "next", " ›"], [i - 1, "prev", " ›"]].forEach(function (d) {
      var g = allFrames[d[0]]; if (!g || !g.name) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "dm-side " + d[1]; b.textContent = g.name + d[2];
      b.addEventListener("click", function (e) { e.stopPropagation(); g.wrap.scrollIntoView({ behavior: "smooth", block: "center" }); });
      f.wrap.appendChild(b);
    });
  });

  function drawGrand() {
    var lo = 0, hi = 0;
    grand.rooms.forEach(function (r) { var tt = r.totals(); lo += tt.lo; hi += tt.hi; });
    var m = function (v) { var n = Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 }); return grand.after ? n + grand.cur : grand.cur + n; };
    document.querySelectorAll(".dm-grand-total").forEach(function (el) { el.textContent = lo === hi ? m(lo) : m(lo) + "–" + m(hi); });
  }
  drawGrand();
})();
