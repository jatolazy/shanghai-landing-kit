/* What changed, for returning visitors. Newest first.
 *
 * Each entry: a date (matches the "facts checked" date when a price or time
 * changed), a one-line change in the visitor's language, and a source where
 * one exists. Keeping it short is the point — a trust ledger, not a dev log.
 * Rendered on the Home footer, opened as a full-screen list.
 */
window.CHANGELOG = [
  {
    date: "2026-12-11",
    en: "Opening one of the four common mistakes near the bottom of the ride page no longer throws you back to the top of the page — it opens in place, and your position stays put.",
    ja: "乗車ページ下部の「よくある落とし穴」を開いてもページ先頭に戻らなくなりました。その場で開き、位置はそのままです。",
    ko: "승차 페이지 아래쪽의 '자주 하는 실수'를 펼쳐도 페이지 맨 위로 튕기지 않고, 그 자리에서 열립니다.",
    zh: "点开出行页最下面的「四个容易踩的坑」不会再整页跳回顶部，而是原地展开，阅读位置保持不变。",
    kind: "app",
    src: ""
  },
  {
    date: "2026-12-11",
    en: "Routes are now checked per airport: Line 10 direct to Yu Garden and Xintiandi from Hongqiao, Airport Link to the resort, real interchanges elsewhere. Travel times and fares now follow the route instead of a single formula.",
    ja: "出発空港ごとに経路を見直しました。虹橋から豫園・新天地は10号線直通、リゾートへは市域空港線、その他は実際の乗換を案内します。時間と運賃も経路に合わせて計算します。",
    ko: "출발 공항별로 경로를 다시 확인했습니다. 훙차오에서 위위안·신톈디는 10호선 직통, 리조트는 시역공항선, 그 외에는 실제 환승을 안내합니다. 시간과 요금도 경로에 맞게 계산합니다.",
    zh: "路线按出发机场重新核对：虹桥到豫园、新天地坐 10 号线直达，去迪士尼走市域机场线，其余目的地给出真实换乘；时间和票价也按实际路线计算，不再用统一公式。",
    kind: "app",
    src: ""
  },
  {
    date: "2026-12-11",
    en: "Destinations off Line 2 now show the real interchange — Xujiahui says People's Square to Line 1, Disney says Jiangsu Road to Line 11 — instead of claiming no change. The maglev is no longer offered for Hongqiao — it ends at Longyang Road, on the far side of the city.",
    ja: "2号線沿線以外の目的地に実際の乗換を表示するようにしました（徐家匯は人民広場で1号線、迪士尼は江蘇路で11号線）。「乗換なし」は誤りでした。虹橋は磁気浮上式の候補から外しました（終点は龍陽路で、街の反対側）。",
    ko: "2호선이 아닌 목적지에 실제 환승 안내를 표시합니다(쉬자후이는 인민광장에서 1호선, 디즈니는 장쑤루에서 11호선). '환승 없음'은 잘못된 안내였습니다. 홍차오는 자기부상열차 후보에서 뺐습니다(종점이 룽양루로 도시 반대편).",
    zh: "不在 2 号线上的目的地现在显示真实换乘：徐家汇是人民广场换 1 号线，迪士尼是江苏路换 11 号线。之前写“不用换乘”是错的；虹桥不再列磁浮，因为磁浮终点在龙阳路，在城的另一头。",
    kind: "app",
    src: ""
  },
  {
    date: "2026-12-11",
    en: "Added a get-online screen, a point-at-the-screen diagnoser, platform directions and a get-off reminder card.",
    ja: "ネット接続画面、画面を指す診断、ホームの方向、降車リマインダーカードを追加しました。",
    ko: "인터넷 연결 화면, 화면 지목 진단, 승강장 방향, 하차 알림 카드를 추가했습니다.",
    zh: "新增联网专屏、指着屏幕说的诊断卡、站台方向和下车提醒卡。",
    kind: "app",
    src: ""
  },
  {
    date: "2026-12-11",
    en: "Fixed offline start on a cleared cache, dark-mode contrast, and made the full-screen cards hold the phone awake.",
    ja: "キャッシュ消去後のオフライン起動、ダークモードのコントラストを修正し、全画面カードで画面を保持するようにしました。",
    ko: "캐시 삭제 후 오프라인 시작, 다크 모드 대비를 수정하고 전체 화면 카드가 화면을 켜 두도록 했습니다.",
    zh: "修复清空缓存后的离线启动、暗色对比度，全屏卡片会保持屏幕常亮。",
    kind: "app",
    src: ""
  },
  {
    date: "2026-12-10",
    en: "Re-checked fares against the 1 Dec metro price change: one-day pass ¥24, three-day pass ¥60, metro only.",
    ja: "12月1日の地下鉄運賃改定に合わせて運賃を再確認：一日券24元、三日券60元、地下鉄専用。",
    ko: "12월 1일 지하철 요금 개정에 맞춰 요금을 재확인: 1일권 24위안, 3일권 60위안, 지하철 전용.",
    zh: "按 12 月 1 日地铁调价重新核对票价：一日票 24 元、三日票 60 元，仅限地铁。",
    kind: "fact",
    src: "https://www.shmetro.com/"
  }
];
