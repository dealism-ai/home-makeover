# 日本：家居购物平台（2026-12 实测）

测试出口 IP 在美国；Yahoo!ショッピング全站搜索、ベルメゾン在日本 IP 下可能可以（未验证）。Amazon 对美国 IP 显示美元价。

**能核实（标题+价格）**：Amazon.co.jp（curl）、Yahoo 单店商品页、ニトリ、IKEA Japan、unico、Francfranc（Shopify；unico JSON 价格是日元 ×100）、ディノス、カインズ。楽天商品页 curl 被拦、WebFetch 能拿标题。LOWYA 要浏览器。
**目前停业，不要跳转**：無印良品ネットストア（2026-11-06 起因撞库攻击停止，恢复未定）、DCMオンライン（维护停止，实体店正常）。

| 平台 | 搜索链接 | 定位 |
|---|---|---|
| 楽天市場 | `https://search.rakuten.co.jp/search/mall/{kw}/` | 最常用 EC（77%）；窗帘、地毯、寝具、观叶植物、壁纸专门店最多 |
| Amazon.co.jp | `https://www.amazon.co.jp/s?k={kw}` | 收纳、照明、DIY 工具、突っ張り棒、ピンフック等小件最快 |
| Yahoo!ショッピング | `https://shopping.yahoo.co.jp/search?p={kw}` | 第三大，结构类似楽天，PayPay 返点 |
| ニトリ | 没有能用的搜索链接（`/ec/keyword/{kw}/` 只对站内预设词有效，其他词返回 410；`/ec/search/?q=` 是空壳）：只给核实过的商品页，找不到就改用楽天的关键词 | "お値段以上"；大件、定制窗帘、Nウォーム寝具、收纳；默认首选 |
| IKEA Japan | `https://www.ikea.com/jp/ja/search/?q={kw}` | 北欧平价，要自己组装 |
| LOWYA | `https://www.low-ya.com/goods?keyword={kw}` | 网红设计家具，性价比 |
| unico | `https://www.unico-fan.co.jp/search?q={kw}` | 都市自然复古风，中–中高 |
| Francfranc | `https://francfranc.com/search?q={kw}` | 时髦杂货、照明、软装 |
| ディノス | `https://www.dinos.co.jp/defaultMall/sitemap/CSfSearchList_001.jsp?KEY_SEARCH={kw}`（关键词必须 Shift_JIS 编码） | 目录邮购老牌，尺寸选择多 |
| ベルメゾン | 官网 403；走楽天 `bellemaison-interior` 店 | 窗帘尺寸非常全 |
| カインズ | `https://www.cainz.com/search/?q={kw}` | 设计感最强的家居建材店；DIY、涂料、收纳、园艺 |
| コーナン | `https://www.kohnan-eshop.com/shop/goods/search.aspx?keyword={kw}` | 关西强势建材店 |
| 島忠 HOME'S | `https://netshop.shimachu.co.jp/shop/goods/search.aspx?keyword={kw}` | 家具+建材（ニトリ集团） |
| 观叶植物 | HitoHana、AND PLANTS、GreenSnapSTORE | 大型绿植配送 |

**品类默认**：大件 ニトリ / LOWYA、IKEA；窗帘寝具 ニトリ / 楽天；ラグ 楽天 / ニトリ、unico；照明 楽天 / IKEA、Francfranc（吸顶灯用引掛シーリング接口）；収納 ニトリ / Amazon、IKEA（無印恢复前不推）；観葉植物 楽天 / HitoHana、AND PLANTS；DIY・塗料 カインズ / Amazon。
**租房（賃貸，原状回復）**：突っ張り棒、2×4 支柱（LABRICO、DRAW A LINE、ディアウォール）——カインズ、コーナン、Amazon、楽天；ピンフック / 石膏ボード用フック（壁美人）——Amazon、カインズ；はがせる壁紙、リメイクシート——楽天（壁紙屋本舗）、Amazon、カインズ、ニトリ。
**参考**：常用 EC 楽天 77%、Amazon 75%、Yahoo 第 3（MMDLabo 2025-12）；家具 66.6% 主要在实体店买（NEXER 2026-01）。
**联盟**：Amazonアソシエイト（インテリア・家具・寝具 3%，DIY・工具 4%，官方）；楽天アフィリエイト（免费无审核，类目 2–4%，单件上限 1,000 円，以楽天キャッシュ支付）；Yahoo!ショッピングアフィリエイト（2026-01 改版，基本 2–4% + 店铺加成最高合计 52%，PayPayマネー）；ニトリ、LOWYA、ベルメゾン等在楽天 / Yahoo 有官方店，商城联盟即可覆盖。官方 API：楽天 Ichiba Item Search API、Amazon 商品 API（都要注册），比抓网页稳定。

## 業者に頼む（找师傅，2026-12-08 实测）

| 平台 | 适合 | 链接 | 参考价 |
|---|---|---|---|
| くらしのマーケット | 定价 + 评价的上门服务：家具組立、カーテンレール・ブラインド取付、テレビ壁掛け | `https://curama.jp/furniture-assembly/`、`https://curama.jp/blind-install/`、`https://curama.jp/tv-wall-mounting/`（搜索页 404，不要拼） | カーテンレール取付 6,500–12,000円/組；壁掛けテレビ 1.5万–8万円 |
| ミツモア | 填需求多家报价：家具組立、壁掛けテレビ、便利屋 | `https://meetsmore.com/services/furniture-assembly`、`/services/tv-wall-mounting`、`/services/handyman` | ベッド組立 2,400–5,000円；テレビ金具取付 18,000–25,000円；便利屋 3,300–6,000円/時 |
| ニトリ 組立サービス | 买ニトリ时在购物车勾选 | `https://www.nitori-net.jp/ec/userguide/delivery/furniture/` | 組立 2,750円/件；設置 6,600円 |
| IKEA 家具組立て | 买 IKEA 时加组装 | `https://www.ikea.com/jp/ja/customer-service/services/assembly/` | 出張費 5,500円〜 + 組立費；壁固定 2,095円/件〜 |
| ANYTIMES | 附近的人帮忙组装 IKEA 等 | `https://www.any-times.com/ikea` | 3,500円〜 |

**默认**：家具組立 → くらしのマーケット（买ニトリ / IKEA 就加官方组装）；カーテンレール → くらしのマーケット blind-install；テレビ壁掛け → くらしのマーケット或ミツモア；照明・电气工事要有電気工事士资格，用ミツモア找；塗装、大型家具移動 → ミツモア便利屋。

**核实ニトリ商品页时**（2026-12 实测）：页面里的 JSON-LD 有好几组 offer（同系列不同尺寸 / 颜色、关联商品），第一个 `price` 常常不是这件。要在 `hasVariant` 里找和 URL 里商品编号一致的那一个，读它的 `price` 和 `availability`；标题对上了但这个规格是 SoldOut 的，不能给。IKEA Japan、ニトリ的运费另算，清单里写"送料別"。
