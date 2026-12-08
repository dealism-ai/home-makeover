# 美国：家居购物平台（2026-12 实测）

**能自动核实**：IKEA US、Article、Burrow、Castlery（curl）、Target（WebFetch）。Walmart 时好时坏。
**不能**：Amazon（503/验证码）、Wayfair 商品页（429，搜索页 curl 可开）、Home Depot、Lowe's、West Elm、Pottery Barn、Crate & Barrel、CB2、Etsy、Rugs USA（403）。HomeGoods 不能网购。

| 零售商 | 搜索链接 | 定位 / 价格带 |
|---|---|---|
| Amazon | `https://www.amazon.com/s?k={q}` | 全品类，收纳、灯、小件、租房神器；$–$$ |
| Wayfair | `https://www.wayfair.com/keyword.php?keyword={q}` | 线上家居第一专营，大件、地毯、灯、窗帘；$–$$$ |
| IKEA US | `https://www.ikea.com/us/en/search/?q={q}` | 平价板式、收纳、灯、纺织；可核实 |
| Target | `https://www.target.com/s?searchTerm={q}` | 平价有设计感的床品、窗帘、装饰、收纳；可核实 |
| Walmart | `https://www.walmart.com/search?q={q}` | 最低价兜底 |
| Costco | `https://www.costco.com/CatalogSearch?keyword={q}` | 会员制，沙发床垫性价比 |
| Home Depot | `https://www.homedepot.com/s/{q}` | DIY、五金、油漆（Behr）、灯 |
| Lowe's | `https://www.lowes.com/search?searchTerm={q}` | DIY、油漆（Valspar、HGTV Home by Sherwin-Williams） |
| Article | `https://www.article.com/search?q={q}` | 中古现代沙发、餐桌，$$；可核实 |
| Castlery | `https://www.castlery.com/us/search?q={q}` | 现代沙发餐桌，$$–$$$；可核实 |
| Burrow | `https://burrow.com/search?q={q}` | 模块化沙发，$$–$$$；可核实 |
| West Elm | `https://www.westelm.com/search/results.html?words={q}` | 中古现代，$$$ |
| Pottery Barn | `https://www.potterybarn.com/search/results.html?words={q}` | 经典美式，$$$ |
| Crate & Barrel | `https://www.crateandbarrel.com/search?query={q}` | 现代经典，$$$ |
| Ruggable | `https://ruggable.com/search?q={q}` | 可机洗地毯，$$ |
| Rugs USA | `https://www.rugsusa.com/search?q={q}` | 平价地毯 |
| Etsy | `https://www.etsy.com/search?q={q}` | 手工挂画、定制小件 |

**品类默认（平价 / 中高端）**：大件 IKEA / Article（备选 Castlery、Burrow）；纺织床品 Target / IKEA（高端 PB、WE 只给搜索）；地毯 Rugs USA 或 Wayfair（搜索）/ Ruggable；灯具 IKEA、Amazon / Article、West Elm；收纳 IKEA / Target；绿植装饰 Target、HomeGoods（到店）/ Etsy；DIY 油漆 Home Depot / Lowe's（只给搜索）。
**租房**：Command 挂钩、tension rod、peel-and-stick 墙纸（NuWallpaper、RoomMates、Tempaper）、plug-in sconce——Target 最容易核实。
**规模参考**：Home News Now 125（2025 家具+床品）：Wayfair 59.6 亿美元、Amazon 57 亿、Walmart 35.2 亿、Costco 35 亿、Williams-Sonoma 集团 29 亿、IKEA 28.1 亿、Target 16.8 亿。
**联盟**：Amazon Associates 家居 3%；Wayfair 约 5–7%（CJ/Impact）；Walmart 最高 4%（Impact）；Home Depot 约 1%（部分装饰 8%）；Lowe's 约 1–2%；IKEA US 无联盟；Target 的佣金制创作者计划 2026-05 关闭，现状需核实；Etsy 约 4%（Awin）；Castlery 有自有联盟页。
