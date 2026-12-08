/*
 * DecorMake 可交互效果图组件（无依赖，离线可用）。
 *
 * 交互：效果图上每件商品有一个小光点；鼠标移到商品上，商品轮廓微微发亮；点击（手机上轻点）后，
 * 这件商品周围出现发光的边框，图上其他部分压暗，一条指引线从商品连到商品卡片；卡片上点"查看商品"
 * 或点整张卡片打开商品页。再点一下遮罩（或按 Esc）就收起。可切换"改造前 / 改造后"。
 *
 * 页面里放一段数据：
 *   <script type="application/json" id="dm-data"> { ...见下... } </script>
 * 再放这些占位元素（按需）：
 *   <div class="dm-look"></div>     效果图 + 可交互商品
 *   <div class="dm-cards"></div>    商品卡片列表（点卡片直接打开商品页）
 *   <div class="dm-table"></div>    清单表（尺寸、位置、数量、价格、购买方式）+ 合计
 *   <span class="dm-total"></span>  总价区间
 * 最后引入本文件：<script src="hotspots.js"></script>
 *
 * 多个房间（整屋报告）：每个房间一段数据 <script type="application/json" class="dm-data" data-room="bedroom">，
 * 这个房间的占位元素也写 data-room="bedroom"（如 <div class="dm-look" data-room="bedroom">）。
 * <span class="dm-grand-total"></span> 显示所有房间加起来的合计。商品编号要全页唯一（按房间加前缀：K1、W1……）。
 *
 * 数据格式：
 * {
 *   "lang": "zh",                       // 界面文字：zh / zh-TW / en / ja / ko / es / fr / de，其他退回 en
 *   "currency": "¥",
 *   "region": "CN",                     // CN / US / JP / KR / TW：决定 IKEA、Amazon、ニトリ等多地区店铺跳哪个站
 *   "render": "render-v1.jpg",          // 效果图（相对路径）
 *   "before": "bedroom.jpg",            // 可选：原图，提供后可切换"改造前 / 改造后"
 *   "items": [
 *     {
 *       "id": "W1", "name": "纯色四件套（床裙款）",
 *       "box": [26, 45, 60, 33],        // 这件东西在效果图里的范围：左、上、宽、高，都是占图宽 / 高的百分比
 *       "poly": [[7,67],[28,63],[85,80],[57,100],[22,100]],  // 可选：更贴合的轮廓（多边形顶点，百分比）。
 *                                       // 透视下的地毯、斜搭的盖毯、不规则的绿植用它；有 poly 时发光边框和压暗都按 poly 走
 *       "x": 47, "y": 52,               // 可选：光点位置（百分比）；不写就放在 box 中心。box 中心落在别的东西上时要写
 *       "size": "1.5m 床", "place": "床上", "qty": 1,
 *       "price": [199, 399],            // 单价的低价、高价；单一价格写 [299, 299]
 *       "store": "淘宝",
 *       "url": "https://...",           // 打开核实过的商品页；没有就不写
 *       "keyword": "纯色 水洗棉 床裙 四件套 1.5m",  // 没有链接时的搜索关键词
 *       "search_url": "https://...",    // 可选：拼好的当地平台搜索链接（格式见 references/stores/）；不写就按 store + region 自动拼
 *       "image": "https://.../thumb.jpg", // 可选：商品图
 *       "status": "verified",           // verified 已核实 / unverified 未能打开核实 / keyword 只有关键词
 *       "note": "查询时缺货"            // 可选：一句提示
 *     }
 *   ]
 * }
 * 图里看不见的东西（灯泡、理线器）不写 box / x / y，只出现在卡片和清单里。
 */
(function () {
  var T = {
    zh: { before: "看改造前", after: "看改造后", open: "查看商品", search: "去搜索", verified: "已核实", unverified: "未能打开核实", keyword: "搜索关键词", notInRender: "图里没画出来", size: "尺寸", place: "位置", qty: "数量", price: "价格", buy: "购买", item: "物品", total: "合计", hint: "点图里的东西，看是什么、在哪买", copied: "已复制关键词", close: "点空白处关闭" },
    "zh-TW": { before: "看改造前", after: "看改造後", open: "查看商品", search: "去搜尋", verified: "已核實", unverified: "未能開啟核實", keyword: "搜尋關鍵字", notInRender: "圖裡沒畫出來", size: "尺寸", place: "位置", qty: "數量", price: "價格", buy: "購買", item: "品項", total: "合計", hint: "點圖裡的東西，看是什麼、在哪買", copied: "已複製關鍵字", close: "點空白處關閉" },
    en: { before: "Show before", after: "Show after", open: "View product", search: "Search", verified: "Verified", unverified: "Couldn't verify", keyword: "Search term", notInRender: "Not shown in the render", size: "Size", place: "Where", qty: "Qty", price: "Price", buy: "Buy", item: "Item", total: "Total", hint: "Tap anything in the picture to see what it is and where to buy it", copied: "Search term copied", close: "Tap outside to close" },
    ja: { before: "ビフォーを見る", after: "アフターを見る", open: "商品を見る", search: "検索する", verified: "確認済み", unverified: "未確認", keyword: "検索ワード", notInRender: "イメージには未表示", size: "サイズ", place: "置き場所", qty: "数量", price: "価格", buy: "購入", item: "アイテム", total: "合計", hint: "画像の中のものをタップすると、商品と購入先が見られます", copied: "検索ワードをコピーしました", close: "外側をタップで閉じる" },
    ko: { before: "바꾸기 전 보기", after: "바꾼 후 보기", open: "상품 보기", search: "검색", verified: "확인됨", unverified: "확인 못 함", keyword: "검색어", notInRender: "이미지에 없음", size: "크기", place: "위치", qty: "수량", price: "가격", buy: "구매", item: "품목", total: "합계", hint: "그림 속 물건을 누르면 상품과 구매처를 볼 수 있어요", copied: "검색어를 복사했어요", close: "바깥을 누르면 닫혀요" },
    es: { before: "Ver antes", after: "Ver después", open: "Ver producto", search: "Buscar", verified: "Verificado", unverified: "No verificado", keyword: "Búsqueda", notInRender: "No aparece en la imagen", size: "Medidas", place: "Dónde", qty: "Cant.", price: "Precio", buy: "Comprar", item: "Artículo", total: "Total", hint: "Toca cualquier cosa de la imagen para ver qué es y dónde comprarla", copied: "Búsqueda copiada", close: "Toca fuera para cerrar" },
    fr: { before: "Voir avant", after: "Voir après", open: "Voir le produit", search: "Rechercher", verified: "Vérifié", unverified: "Non vérifié", keyword: "Recherche", notInRender: "Absent de l'image", size: "Dimensions", place: "Où", qty: "Qté", price: "Prix", buy: "Acheter", item: "Article", total: "Total", hint: "Touchez un objet de l'image pour voir ce que c'est et où l'acheter", copied: "Recherche copiée", close: "Touchez à côté pour fermer" },
    de: { before: "Vorher zeigen", after: "Nachher zeigen", open: "Zum Produkt", search: "Suchen", verified: "Geprüft", unverified: "Nicht geprüft", keyword: "Suchbegriff", notInRender: "Nicht im Bild", size: "Maße", place: "Wo", qty: "Anz.", price: "Preis", buy: "Kaufen", item: "Artikel", total: "Summe", hint: "Tippe auf etwas im Bild, um zu sehen, was es ist und wo es das gibt", copied: "Suchbegriff kopiert", close: "Daneben tippen zum Schließen" }
  };

  var css = [
    ".dm-wrap{position:relative;display:block;border-radius:14px;overflow:hidden;line-height:0;background:#ddd;user-select:none;-webkit-user-select:none}",
    ".dm-wrap>img{width:100%;display:block}",
    ".dm-wrap img.dm-before{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s;pointer-events:none}",
    ".dm-wrap.dm-show-before img.dm-before{opacity:1}",
    ".dm-wrap.dm-show-before .dm-svg,.dm-wrap.dm-show-before .dm-spot{display:none}",
    ".dm-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}",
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
    ".dm-spot{position:absolute;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 0 0 4px rgba(255,255,255,.28),0 1px 6px rgba(0,0,0,.35);pointer-events:none;transition:opacity .25s}",
    ".dm-spot::after{content:'';position:absolute;inset:-7px;border-radius:50%;border:1.5px solid rgba(255,255,255,.8);animation:dm-ring 2.2s ease-out infinite}",
    "@keyframes dm-ring{0%{transform:scale(.55);opacity:1}100%{transform:scale(1.6);opacity:0}}",
    ".dm-active .dm-spot{opacity:0}",
    ".dm-card-pop{position:absolute;z-index:6;width:min(270px,42%);background:rgba(255,255,255,.97);backdrop-filter:blur(8px);border-radius:14px;box-shadow:0 18px 50px rgba(0,0,0,.35);line-height:1.45;font-size:13px;color:#2b2622;overflow:hidden;cursor:pointer;opacity:0;transform:translateY(6px) scale(.98);transition:opacity .25s .12s,transform .25s .12s}",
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
    ".dm-closehint{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);color:rgba(255,255,255,.85);font-size:12px;line-height:1.4;pointer-events:none;opacity:0;transition:opacity .3s}",
    ".dm-active .dm-closehint{opacity:1}",
    ".dm-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:10px 2px 0;font-size:13px;color:#7a716a;line-height:1.4}",
    ".dm-toggle{border:1px solid #d9d0c5;background:#fff;border-radius:16px;padding:5px 13px;font-size:13px;cursor:pointer;white-space:nowrap}",
    "@media (max-width:640px){.dm-card-pop{position:fixed!important;left:12px!important;right:12px;bottom:12px;top:auto!important;width:auto}.dm-lead,.dm-leadDot{display:none}}",
    ".dm-cardgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:10px 0}",
    ".dm-card{background:#fff;border:1px solid #e6dfd6;border-radius:12px;overflow:hidden;cursor:pointer;line-height:1.45;font-size:13px;color:#2b2622;text-decoration:none;display:block;transition:box-shadow .15s,transform .15s}",
    ".dm-card:hover,.dm-card.dm-on{box-shadow:0 0 0 2px #b0683a;transform:translateY(-1px)}",
    ".dm-card img{width:100%;height:120px;object-fit:contain;background:#f6f3ef;display:block}",
    ".dm-card .dm-name{font-size:14px}",
    ".dm-card .dm-id{display:inline-block;background:#2b2622;color:#fff;border-radius:9px;padding:0 6px;font-size:11px;margin-right:5px;vertical-align:1px}",
    ".dm-tbl{width:100%;border-collapse:collapse;background:#fff;font-size:14px}",
    ".dm-tbl th,.dm-tbl td{border:1px solid #e6dfd6;padding:7px 9px;text-align:left;vertical-align:top}",
    ".dm-tbl th{background:#f3eee8}",
    ".dm-tbl td.n{text-align:right;white-space:nowrap}",
    ".dm-tbl tr.dm-on td{background:#fbefe6}",
    ".dm-tbl tr.dm-sum td{font-weight:700;background:#f8f4ef}",
    ".dm-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#2b2622;color:#fff;padding:8px 14px;border-radius:18px;font-size:13px;z-index:9;opacity:0;transition:opacity .2s}"
  ].join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toast(msg) {
    var el = document.querySelector(".dm-toast");
    if (!el) { el = document.createElement("div"); el.className = "dm-toast"; document.body.appendChild(el); }
    el.textContent = msg; el.style.opacity = 1; setTimeout(function () { el.style.opacity = 0; }, 1600);
  }
  function highlight(id) {
    document.querySelectorAll("[data-dm]").forEach(function (el) { el.classList.toggle("dm-on", el.getAttribute("data-dm") === id); });
  }
  var NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  var nodes = Array.prototype.slice.call(document.querySelectorAll("script#dm-data, script.dm-data"));
  var grandLo = 0, grandHi = 0, grandCur = "";

  nodes.forEach(function (node) {
    var data;
    try { data = JSON.parse(node.textContent); } catch (e) { console.error("dm-data JSON 有误", e); return; }
    var t = T[data.lang] || T.en, cur = data.currency || "", items = data.items || [];
    grandCur = cur;
    var room = node.getAttribute("data-room");
    function pick(sel) { return document.querySelectorAll(room ? sel + '[data-room="' + room + '"]' : sel + ":not([data-room])"); }
    function money(v) { return cur + Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 }); }
    function priceText(it) {
      var p = it.price || []; if (!p.length) return "";
      var q = it.qty || 1, lo = p[0] * q, hi = (p[1] == null ? p[0] : p[1]) * q;
      return lo === hi ? money(lo) : money(lo) + "–" + money(hi);
    }
    function tag(it) {
      if (it.status === "verified") return '<span class="dm-tag">' + t.verified + "</span>";
      if (it.status === "unverified") return '<span class="dm-tag dm-warn">' + t.unverified + "</span>";
      if (it.status === "keyword" || !it.url) return '<span class="dm-tag">' + t.keyword + "</span>";
      return "";
    }
    // 没有核实过的商品页时，打开当地平台的搜索结果。优先用数据里写好的 search_url；
    // 否则按店名 + 地区（data.region：CN / US / JP / KR / TW）拼一个；都不认识就用 Google。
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
      [/振宇/i, "https://www.google.com/search?q=site%3Azhenyu.com.tw+{q}"]
    ];
    var GOOGLE = { CN: "https://www.baidu.com/s?wd={q}", JP: "https://www.google.co.jp/search?q={q}", KR: "https://www.google.co.kr/search?q={q}", TW: "https://www.google.com.tw/search?q={q}", US: "https://www.google.com/search?q={q}" };
    function searchUrl(it) {
      if (it.search_url) return it.search_url;
      var q = encodeURIComponent(it.keyword || it.name), s = it.store || "", region = (data.region || "").toUpperCase();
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
    function copyKeyword(it) { if (!it.url && it.keyword && navigator.clipboard) navigator.clipboard.writeText(it.keyword).then(function () { toast(t.copied); }); }
    function cardBody(it, withId) {
      var meta = [it.size, it.store].filter(Boolean).map(esc).join(" · ");
      return (it.image ? '<img class="dm-thumb" src="' + esc(it.image) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : "") +
        '<div class="dm-body">' + (withId ? "" : '<div class="dm-kicker">' + esc(it.id) + (it.place ? " · " + esc(it.place) : "") + "</div>") +
        '<div class="dm-name">' + (withId ? '<span class="dm-id">' + esc(it.id) + "</span>" : "") + esc(it.name) + tag(it) + "</div>" +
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

    // ===== 效果图 =====
    pick(".dm-look").forEach(function (box) {
      var wrap = document.createElement("div"); wrap.className = "dm-wrap";
      wrap.innerHTML = '<img src="' + esc(data.render) + '" alt="">' + (data.before ? '<img class="dm-before" src="' + esc(data.before) + '" alt="">' : "");
      box.appendChild(wrap);
      var img = wrap.querySelector("img");
      var svg = svgEl("svg", { "class": "dm-svg", viewBox: "0 0 100 100", preserveAspectRatio: "none" });
      var maskId = "dm-mask-" + Math.random().toString(36).slice(2);
      var defs = svgEl("defs", {}), mask = svgEl("mask", { id: maskId });
      mask.appendChild(svgEl("rect", { x: 0, y: 0, width: 100, height: 100, fill: "#fff" }));
      var hole = svgEl("rect", { x: 0, y: 0, width: 0, height: 0, rx: 1.2, ry: 1.2, fill: "#000" });
      var holePoly = svgEl("polygon", { points: "", fill: "#000", stroke: "#000", "stroke-width": 1.6, "stroke-linejoin": "round" });
      mask.appendChild(hole); mask.appendChild(holePoly); defs.appendChild(mask); svg.appendChild(defs);
      var veil = svgEl("rect", { "class": "dm-veil", x: 0, y: 0, width: 100, height: 100, mask: "url(#" + maskId + ")" });
      var glows = {}, hits = [];
      var visible = items.filter(function (it) { return boxOf(it); });
      // 先放小的，再放大的：点击时小件优先（比如床上的腰枕、被子上的盖毯）
      var order = visible.slice().sort(function (a, b) { var A = boxOf(a), B = boxOf(b); return B[2] * B[3] - A[2] * A[3]; });
      order.forEach(function (it) {
        var b = boxOf(it);
        var pp = polyPts(it);
        var hit = pp ? svgEl("polygon", { "class": "dm-hit", points: pp }) : svgEl("rect", { "class": "dm-hit", x: b[0], y: b[1], width: b[2], height: b[3] });
        hit.setAttribute("data-id", it.id); hits.push(hit); svg.appendChild(hit);
      });
      svg.appendChild(veil);
      visible.forEach(function (it) {
        var b = boxOf(it);
        var pp = polyPts(it);
        var g = pp ? svgEl("polygon", { "class": "dm-glow", points: pp, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" })
          : svgEl("rect", { "class": "dm-glow", x: b[0], y: b[1], width: b[2], height: b[3], rx: 1.2, ry: 1.2, "vector-effect": "non-scaling-stroke" });
        glows[it.id] = g; svg.appendChild(g);
      });
      var lead = svgEl("polyline", { "class": "dm-lead", points: "", "vector-effect": "non-scaling-stroke" });
      var leadDot = svgEl("circle", { "class": "dm-leadDot", cx: 0, cy: 0, r: 0.6 });
      svg.appendChild(lead); svg.appendChild(leadDot);
      wrap.appendChild(svg);

      visible.forEach(function (it) {
        var b = boxOf(it);
        var s = document.createElement("span"); s.className = "dm-spot";
        s.style.left = (it.x != null ? it.x : b[0] + b[2] / 2) + "%";
        s.style.top = (it.y != null ? it.y : b[1] + b[3] / 2) + "%";
        wrap.appendChild(s);
      });

      var hint = document.createElement("div"); hint.className = "dm-closehint"; hint.textContent = t.close; wrap.appendChild(hint);

      var pop = null, current = null;
      function close() {
        wrap.classList.remove("dm-active"); current = null; highlight(null);
        Object.keys(glows).forEach(function (k) { glows[k].classList.remove("dm-sel"); });
        lead.classList.remove("dm-sel"); leadDot.classList.remove("dm-sel");
        if (pop) { var p = pop; p.classList.remove("dm-in"); setTimeout(function () { p.remove(); }, 250); pop = null; }
      }
      function open(it) {
        if (current === it.id) { close(); return; }
        close(); current = it.id; highlight(it.id);
        var b = boxOf(it), pad = 1.2, pp = polyPts(it);
        if (pp) { holePoly.setAttribute("points", pp); hole.setAttribute("width", 0); hole.setAttribute("height", 0); }
        else {
          holePoly.setAttribute("points", "");
          hole.setAttribute("x", b[0] - pad); hole.setAttribute("y", b[1] - pad);
          hole.setAttribute("width", b[2] + 2 * pad); hole.setAttribute("height", b[3] + 2 * pad);
        }
        wrap.classList.add("dm-active");
        glows[it.id].classList.add("dm-sel");

        pop = document.createElement("div"); pop.className = "dm-card-pop";
        pop.innerHTML = cardBody(it, false) + '<a class="dm-go" href="' + esc(target(it)) + '" target="_blank" rel="noopener">' + (it.url ? t.open : t.search) + " <span>→</span></a></div>";
        pop.addEventListener("click", function (ev) { ev.stopPropagation(); copyKeyword(it); if (ev.target.closest("a")) return; window.open(target(it), "_blank", "noopener"); });
        wrap.appendChild(pop);

        // 卡片放在不挡住这件东西的地方：优先放左右两侧，两侧都放不下就放上方或下方；指引线从商品边缘拐一下连到卡片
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
        // 都放不下（东西太大）：放在离它中心最远的角上
        if (!spots.length) spots.push({ side: cx < 50 ? "right" : "left", x: cx < 50 ? 97 - cardW : 3, y: cy < 50 ? 97 - cardH : 3 });
        // 两侧优先选离画面中心近的那一侧，卡片更容易看到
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
        leadDot.setAttribute("cx", sx); leadDot.setAttribute("cy", sy);
        leadDot.setAttribute("r", 0.55); leadDot.setAttribute("transform", "");
        // 圆点在非等比缩放下会变形：按宽高比修正
        var ratio = H / W; leadDot.setAttribute("transform", "translate(" + sx + "," + sy + ") scale(" + ratio + ",1) translate(" + (-sx) + "," + (-sy) + ")");
        requestAnimationFrame(function () { pop.classList.add("dm-in"); lead.classList.add("dm-sel"); leadDot.classList.add("dm-sel"); });
      }
      function itemById(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; }

      hits.forEach(function (h) {
        var id = h.getAttribute("data-id");
        h.addEventListener("mouseenter", function () { if (!current) { glows[id].classList.add("dm-hover"); highlight(id); } });
        h.addEventListener("mouseleave", function () { glows[id].classList.remove("dm-hover"); if (!current) highlight(null); });
        h.addEventListener("click", function (e) { e.stopPropagation(); glows[id].classList.remove("dm-hover"); open(itemById(id)); });
      });
      veil.addEventListener("click", function (e) { e.stopPropagation(); close(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
      window.addEventListener("resize", function () { if (current) { var id = current; current = null; open(itemById(id)); } });
      wrap.addEventListener("dm-open", function (e) { open(itemById(e.detail)); });

      var bar = document.createElement("div"); bar.className = "dm-bar";
      bar.innerHTML = "<span>" + t.hint + "</span>" + (data.before ? '<button class="dm-toggle">' + t.before + "</button>" : "");
      box.appendChild(bar);
      var tg = bar.querySelector(".dm-toggle");
      if (tg) tg.addEventListener("click", function () { close(); var on = wrap.classList.toggle("dm-show-before"); tg.textContent = on ? t.after : t.before; });
    });

    // ===== 商品卡片 =====
    pick(".dm-cards").forEach(function (box) {
      var g = document.createElement("div"); g.className = "dm-cardgrid";
      items.forEach(function (it) {
        var a = document.createElement("a"); a.className = "dm-card"; a.setAttribute("data-dm", it.id);
        a.href = target(it); a.target = "_blank"; a.rel = "noopener";
        a.innerHTML = cardBody(it, true) + (boxOf(it) ? "" : '<div class="dm-meta">' + t.notInRender + "</div>") + "</div>";
        a.addEventListener("mouseenter", function () { highlight(it.id); });
        a.addEventListener("click", function () { copyKeyword(it); });
        g.appendChild(a);
      });
      box.appendChild(g);
    });

    // ===== 清单表 + 合计 =====
    var lo = 0, hi = 0;
    items.forEach(function (it) { var p = it.price || [], q = it.qty || 1; if (p.length) { lo += p[0] * q; hi += (p[1] == null ? p[0] : p[1]) * q; } });
    var totalText = lo === hi ? money(lo) : money(lo) + "–" + money(hi);
    pick(".dm-total").forEach(function (el) { el.textContent = totalText; });
    pick(".dm-table").forEach(function (box) {
      var rows = items.map(function (it) {
        var buy = it.url ? '<a href="' + esc(it.url) + '" target="_blank" rel="noopener">' + esc(it.store || t.open) + "</a>"
          : '<a href="' + esc(searchUrl(it)) + '" target="_blank" rel="noopener">' + esc(it.keyword || it.name) + "</a>";
        return '<tr data-dm="' + esc(it.id) + '"><td>' + esc(it.id) + "</td><td>" + esc(it.name) + tag(it) + "</td><td>" + esc(it.size) +
          "</td><td>" + esc(it.place) + '</td><td class="n">' + (it.qty || 1) + '</td><td class="n">' + priceText(it) + "</td><td>" + buy + "</td></tr>";
      }).join("");
      box.innerHTML = '<table class="dm-tbl"><tr><th>#</th><th>' + t.item + "</th><th>" + t.size + "</th><th>" + t.place + '</th><th class="n">' + t.qty +
        '</th><th class="n">' + t.price + "</th><th>" + t.buy + "</th></tr>" + rows +
        '<tr class="dm-sum"><td colspan="5">' + t.total + '</td><td class="n">' + totalText + "</td><td></td></tr></table>";
      box.querySelectorAll("tr[data-dm]").forEach(function (tr) { tr.addEventListener("mouseenter", function () { highlight(tr.getAttribute("data-dm")); }); });
    });
    grandLo += lo; grandHi += hi;
  });

  document.querySelectorAll(".dm-grand-total").forEach(function (el) {
    var m = function (v) { return grandCur + Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 }); };
    el.textContent = grandLo === grandHi ? m(grandLo) : m(grandLo) + "–" + m(grandHi);
  });
})();
