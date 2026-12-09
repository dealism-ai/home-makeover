# 韩国：家居购物平台（2026-12 实测）

测试出口 IP 在美国；11번가、G마켓、SSG 在韩国 IP 下可能不同（未验证）。

**curl 就能核实（标题+价格）**：IKEA 코리아、한샘몰、다이소몰（搜索接口 `https://www.daisomall.co.kr/ssn/search/Search?searchTerm={kw}` 直接回 JSON）、29CM、무신사搜索页。
**要真实浏览器才能核实**：오늘의집（商品页 JSON-LD 有价格）、무신사商品页。
**不能**：쿠팡（全站 403，确认封锁）、네이버쇼핑（418 / 禁止）、G마켓/옥션（CAPTCHA）、SSG（403）、11번가（海外 IP 520）。合规替代：네이버 검색 API（要注册应用）、쿠팡 파트너스 Open API（要审核）。

| 平台 | 搜索链接 | 定位 |
|---|---|---|
| 오늘의집 | `https://ohou.se/search/index?query={kw}` | 家居垂直平台第一；靠집들이内容和评价；年轻租房族首选；全屋品类 + 시공 |
| 쿠팡 | `https://www.coupang.com/np/search?q={kw}` | 全民使用率最高；수납、생활용품、압축봉、침구、공구；로켓배송次日达 |
| 네이버쇼핑 | `https://search.shopping.naver.com/search/all?query={kw}` | 比价搜索入口；长尾小卖家最多（맞춤 커튼、러그、조명、식물） |
| 29CM（이구홈） | `https://www.29cm.co.kr/store/search?keyword={kw}` | 设计感家具、조명、오브제、침구；2025–26 增长最快 |
| 무신사 | `https://www.musinsa.com/search/goods?keyword={kw}` | 设计品牌选品 |
| IKEA 코리아 | `https://www.ikea.com/kr/ko/search/?q={kw}` | 平价成套、수납、텍스타일、조명 |
| 한샘몰 | 分类页 `store.hanssem.com/category/{id}`（搜索参数未确定） | 国产大件 + 施工 |
| 까사미아 | `https://www.guud.com/shop/search?query={kw}` | 中高端生活方式家具（신세계系） |
| 다이소 | `https://www.daisomall.co.kr/ssn/search/SearchGoods?searchTerm={kw}` | 极低价（多在 5,000원以下）；租房小改造神器 |
| 11번가 / G마켓 / SSG | `https://search.11st.co.kr/Search.tmall?kwd={kw}` / `https://www.gmarket.co.kr/n/search?keyword={kw}` / `https://www.ssg.com/search.ssg?target=all&query={kw}` | 综合，家居不突出 |

**"当地最常用的综合平台"指哪家**：家居软装以 오늘의집 为准（年轻租房族首选）；日用、收纳、工具这类标准品以 쿠팡 为准（全民使用率最高，但只能给搜索链接）。清单里两类都有时，两家都给。

**品类默认**：大件 오늘의집 + IKEA（中高预算加 한샘、29CM）；패브릭·침구·커튼 오늘의집 + 29CM（平价加 IKEA）；러그 오늘의집 + IKEA；조명 오늘의집 + 29CM；수납 IKEA + 다이소；식물 네이버 스마트스토어 + 오늘의집；DIY·페인트·공구 쿠팡 + 오늘의집（小件 다이소）。
**租房（전월세）**：꼭꼬핀（石膏板细钉）、압축봉（다이소 最便宜）、시트지 / 인테리어 필름（다이소约 6,000원一卷）、무타공 커튼레일·선반·후크；退租要 원상복구。
**市场参考**：25–36 岁独居者家具软装主购渠道：网络쇼핑 50.4%、오늘의집 42.9%、쿠팡 40.5%（오픈서베이 2026）；오늘의집 2025 营收首破 3000 억원，MAU 约 346 万；한샘、리바트营收下滑并转向外部平台。
**联盟**：쿠팡 파트너스（19 岁以上、要审核，最高约 3%，인플루언서加码到 7%，cookie 24h）；네이버 쇼핑 커넥트（2025-07 上线，卖家自定比例，报道称 15–20%，要 네이버创作者身份）；오늘의집 큐레이터（注册用户可开通，约 1–2%，当前比例未核实）；IKEA、한샘、다이소、29CM 未找到公开联盟。

## 맡길 곳（找师傅，2026-12-08 实测）

| 平台 | 适合 | 链接 | 参考价 |
|---|---|---|---|
| 숨고 | 고수 报价：가구 조립、커튼 / 블라인드、조명、도배 / 페인트 | 搜索 `https://soomgo.com/search/pro?keyword={q}`（curl 返回 403 是拦截，浏览器能开） | 가구 조립 平均 10만원（4만–26만）；블라인드·커튼 설치 平均 32만원（含产品） |
| 당근 동네 업체 | 附近个人 / 小店：조명、커튼、가구 조립，便宜 | `https://www.daangn.com/kr/search/local-profile/?q={q}` | 조명 설치 3만원〜；커튼·블라인드 1.5만원/개〜 |
| 미소 | 家具组装比价（最多 4 家） | `https://miso.kr/setting-furniture` | 页面不标价 |
| IKEA 조립 서비스 | 买 IKEA 时加组装（只能和配送一起申请） | `https://www.ikea.com/kr/ko/customer-service/services/assembly/` | 每件最低 30,000원 |
| 짐싸 | 원룸 搬家、大件搬运 | `https://www.zimssa.com/` | — |

**默认**：가구 조립 → IKEA 조립（买 IKEA 时），其他 숨고 / 미소；커튼·블라인드、조명 → 당근（便宜）或 숨고；도배·페인트 → 숨고；큰 가구 이동 → 짐싸。
