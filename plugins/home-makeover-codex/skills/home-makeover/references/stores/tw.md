# 台湾：家居购物平台（2026-12 实测）

**能自动核实（标题+价格）**：PChome（另有公开搜索 API：`https://ecshweb.pchome.com.tw/search/v4.3/all/results?q={kw}&page=1` 直接回 JSON）、Yahoo 购物中心 / 拍卖、IKEA 台湾（商品页和分类页）、NITORI（官网搜索是前端渲染抓不到，走 PChome 上的 NITORI 官方店核实）。看出口 IP：momo、特力屋、博客来（WebFetch 能过）。
**不能**：蝦皮（空壳+验证）、樂天（安全验证）、酷澎、露天（403）。
**不要用**：easyhouse.com.tw（原生活工场域名，现转址到博弈网站）。

| 平台 | 搜索链接 | 定位 |
|---|---|---|
| 蝦皮 Shopee | `https://shopee.tw/search?keyword={kw}` | 流量第 1；最低价、长尾最广：小家具、布品、收纳、租屋小物、壁贴、伸缩杆、定制窗帘卖家 |
| momo | `https://www.momoshop.com.tw/search/searchShop.jsp?keyword={kw}` | 营收市占第 1（22.5%）；品牌家具寝具灯具、24h 到货 |
| PChome 24h | `https://24h.pchome.com.tw/search/?q={kw}` | 自营快速到货；收纳、寝具、灯；最易自动核实 |
| 酷澎 Coupang | `https://www.tw.coupang.com/search?q={kw}`（格式未验证） | 2026 上半年流量 +108%，第 4 |
| Yahoo 购物中心 | `https://tw.buy.yahoo.com/search/product?p={kw}` | 品牌寝具窗帘；可核实 |
| IKEA 台湾 | `https://www.ikea.com.tw/zh/search?q={kw}`（搜索页 JS；分类页可抓） | 大件、收纳、布品、灯、地毯；租屋小坪数首选；可核实 |
| NITORI 宜得利 | `https://www.nitori-net.tw/search?keyword={kw}` | 窗帘（遮光 1/2/3 级、简易定制）、寝具、收纳、床垫；官网抓不到，核实和给链接都用 PChome 的 NITORI 官方店商品页 |
| 無印良品 | `https://shop.muji.tw/V2/Search?q={kw}&shopId=41566` | PP 收纳、木柜、寝具；中价偏高 |
| HOLA 和乐家居 | `https://www.hola.com.tw/search?q={kw}`（格式未验证） | 软装、寝具、收纳（特力集团） |
| 特力屋 | `https://www.trplus.com.tw/search?q={kw}` | 油漆（得利、虹牌、立邦）、五金、灯具、卫浴；有安装 |
| 振宇五金 | `https://shop.zhenyu.com.tw`（搜索格式未验证） | 平价五金连锁，约百家门市 |
| 詩肯柚木 | 官网 | 实木家具，中高价 |

**品类默认**：大件 IKEA + NITORI（高价加詩肯）；布品寝具 NITORI + IKEA（中价 HOLA、MUJI）；地毯 IKEA + NITORI；灯具 IKEA + 特力屋（吸顶灯、要安装的）；收纳 IKEA + MUJI（便宜替代 PChome、蝦皮）；植栽 实体花市 / 蝦皮、momo；DIY 油漆 特力屋 + 振宇五金。生活工场门店大量关闭，不作默认。
**注意**：PChome、蝦皮的寝具组合商品，标题和规格说明常常对不上（标题写"床包枕套組"、规格里又说含两用被套），说清楚含什么之前要两处都看，有冲突就写"内容以商品页为准"，或者分开买。
**租屋用语**：用台湾习惯的说法：免釘、無痕、免打孔、可復原。
**租屋**：免钉胶+层架、3M Command 无痕挂勾、伸缩杆（便宜的只承重 1–2kg，挂衣服选 30–60kg 级；越长承重越低）、壁贴、黏贴式魔鬼毡窗帘；主要在蝦皮，另有 IKEA、NITORI、大創、特力屋。老旧油漆或壁纸墙撕无痕贴可能连漆撕下。
**单位**：1 台尺 = 30.3cm；1 坪 ≈ 3.3058㎡（室内面积和装修报价用坪）。床垫：单人 3 尺（91cm）、单人加大 3.5 尺（106cm）、标准双人 5 尺（152cm，最普遍）、双人加大 6 尺（182cm）、特大 6×7 尺；长度一律 6.2 尺（约 188cm）。下单前用公分确认。
**窗帘**：IKEA 多为两件一组、标单片宽，用量桿宽 ×1.5–2；NITORI 现成窗帘单片装、已做 1.5 倍褶；遮光分级 1 级最高（≥99.99%）。
**联盟**：蝦皮分润计划（要审核、社群门槛，官方未公开分类费率，现在能否报名不确定）；momo 点点赚新版 2026-02 上线（最高 20%，家具类费率未查到）；通路王 iChannels（个人可加入，momo、博客來曾是广告主）；PChome、IKEA、NITORI、特力未找到公开联盟。
**参考**：104／未来流通研究所 2026H1 电商流量排行；数位时代 2025 零售市占。

## 找師傅（2026-12-08 實測）

| 平台 | 適合 | 連結 | 參考價 |
|---|---|---|---|
| PRO360 達人網 | 窗簾軌道、家具組裝、燈具、油漆、水電、搬家，台灣最全 | 搜尋 `https://www.pro360.com.tw/search?q={q}`；分類 `https://www.pro360.com.tw/category/curtain_rail_install`、`/category/ikea_furniture_assembly`、`/category/wall_painting`、`/category/handyman_ver2`、`/category/lighting_maintenance`、`/category/moving` | 窗簾軌道 NT$200–300/支；代客組裝 NT$600–3,000/件；油漆 NT$500–1,500/坪；燈具安裝 NT$900 起 |
| IKEA 組裝 / 上牆服務 | 買 IKEA 時加組裝、上牆 | `https://www.ikea.com.tw/zh/customerservice/about-service/assembly` | 商品價 7%，最低 NT$400；鑽洞 NT$30/洞 |
| 特力屋管家 | 免費到府評估：燈具、小修繕 | `https://www.trplus.com.tw/` | 官網不標價 |

**默認**：窗簾軌道 / 桿 → PRO360；家具組裝 → IKEA 官方，非 IKEA 用 PRO360；燈具 / 小水電 → PRO360「燈具安裝」或特力屋管家；油漆 → PRO360；搬大件 → PRO360 moving。

**核实 PChome 商品**（2026-12 复测）：以前用的 `ecapi-cdn.pchome.com.tw/ecshop/prodapi/v2/prod/…` 现在回 200 但内容是空的，**不要再用**。直接抓商品页 `https://24h.pchome.com.tw/prod/{商品编号}`，看 `<title>` 和页面里的 `"price"`；找商品用上面的搜索 API v4.3（仍可用）。
**IKEA 台湾**：`/en/` 页面换成 `/zh/` 就能用；分类路径写错时会悄悄跳回首页且返回 200（WebSearch 给的旧商品网址也常这样），要看最终页面标题。常用分类路径（2026-12 实测）：地毯 `/zh/products/home-furnishing-rugs/rugs`、落地灯 `/zh/products/luminaires/floor-lamps`、灯泡 `/zh/products/light-sources-and-smart-lighting/light-sources`、收纳盒 `/zh/products/boxes-and-organisers/boxes-and-baskets`。
**品名会骗人**：IKEA TÄRNABY 桌灯的名字像蘑菇灯，打开商品图其实是玻璃罩油灯造型——一定看商品图，不只看标题。
