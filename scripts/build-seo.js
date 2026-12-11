#!/usr/bin/env node
/* Builds the crawlable surface of the site.
 *
 * The app itself is a JS-rendered SPA: search engines can render it, but most
 * AI crawlers (GPTBot, ClaudeBot, PerplexityBot) do not execute JavaScript and
 * would see an empty page. So each language gets a static page with the same
 * facts in plain HTML, plus sitemap.xml and a robots.txt that explicitly lets
 * the overseas crawlers in.
 *
 * Usage: node scripts/build-seo.js [baseUrl]
 */
"use strict";
var fs = require("fs");
var path = require("path");

var RAW_BASE = process.argv[2] || "https://jatolazy.github.io/shanghai-landing-kit";
var BASE = String(RAW_BASE).trim().replace(/\/+$/, "");
/* BASE is spliced into canonical, og:url and JSON-LD, so a hostile or fat-fingered
   argument would land straight in the markup. Only a plain http(s) origin+path
   with no quotes, angle brackets or whitespace is accepted. */
if (!/^https?:\/\/[A-Za-z0-9.-]+(?::\d+)?(\/[A-Za-z0-9._~\-\/]*)?$/.test(BASE)) {
  console.error("build-seo: BASE must be a plain http(s) URL, got: " + JSON.stringify(RAW_BASE));
  process.exit(1);
}
var ROOT = path.resolve(__dirname, "..");
/* Dates, fares and times all come from the single facts module shared with the
   running app and the unit tests. Change a fact once in js/facts.js. */
var F = require("../js/facts.js");
var CHECKED_ISO = F.checkedISO;
var CHECKED = F.checkedLocal.en;
/* Short aliases for the numbers quoted as prose in the three static pages. */
var N = {
  pass1: F.pass.day, pass3: F.pass.threeDay,
  mag: F.maglev.single, magRet: F.maglev.ret, magPass: F.maglev.withBoardingPass,
  magLast: F.maglev.lastFromPudong, magLastLy: F.maglev.lastFromLongyang,
  link: F.link.fare, nightLo: F.nightBus.low, nightHi: F.nightBus.high,
  taxiPL: F.taxi.pudong[0], taxiPH: F.taxi.pudong[1],
  taxiHL: F.taxi.hongqiao[0], taxiHH: F.taxi.hongqiao[1]
};

/* Facts below are the same ones the app ships. Source list at the bottom. */
var C = {
  en: {
    lang: "en", dir: "en", htmlLang: "en",
    title: "Shanghai Landing Kit — land, pay, ride (offline guide)",
    desc: "How to get online, pay, and ride from Pudong or Hongqiao airport into Shanghai: fares, last trains, taxi ranks, and the traps that catch first-time visitors.",
    h1: "Land. Pay. Ride.",
    lede: "A pocket guide for your first 30 minutes in Shanghai. It works offline after one visit, and it is written for people who have never been here.",
    appCta: "Open the interactive guide",
    appNote: "Works offline. English, Japanese and Korean.",
    s1: "1. Get online",
    s1b: [
      "Airport Wi-Fi: free. Scan your passport or enter your phone number at the kiosk to get the code.",
      "eSIM: install it before you fly. Keep your home SIM switched on — payment apps send an SMS code.",
      "Tourist SIM: 7, 15 or 30 days at the arrivals service centre."
    ],
    s2: "2. Pay",
    s2b: [
      "Tap your own card. Visa, Mastercard, Amex, JCB and UnionPay open the metro gate directly. No app, no account, no ticket. This is what most people need.",
      "Alipay. About 15 minutes to set up, and it accepts a foreign phone number and a passport. Do it before you fly.",
      "WeChat Pay. Same idea, but a new account usually needs an existing user to scan a QR code for you, and the code expires in minutes.",
      "Cash and paper tickets. Still legal everywhere. Keep small notes; some machines take notes, staffed windows always do."
    ],
    s2fix: "If the identity check fails: retake the passport photo on a flat surface with no glare, turn the VPN off, match the card name to the passport exactly, and stop after one wrong try — three to five failures lock the check for 24 hours.",
    s3: "3. Airport to city",
    th: ["Option", "Time", "Fare", "Runs"],
    rows: [
      ["Metro Line 2 (Pudong)", "60–70 min to People's Square", "about ¥" + F.fare(38), "06:00–22:30"],
      ["Maglev + metro (Pudong)", "8 min to Longyang Road, then Line 2", "¥" + N.mag + " + metro fare", "07:02–" + N.magLast],
      ["Airport Link Line (Pudong)", F.link.minutes + " min, to Hongqiao only", "¥" + N.link, "06:00–22:00"],
      ["Metro Line 2 / 10 (Hongqiao)", "8 min to Hongqiao station, 25–45 min to the city", "¥" + F.fare(4) + "–" + F.fare(23), F.hhmm(F.svc.sha.metro[0]) + "–" + F.hhmm(F.svc.sha.metro[1])],
      ["Taxi", "45–60 min", "¥" + N.taxiPL + "–" + N.taxiPH + " (Pudong), ¥" + N.taxiHL + "–" + N.taxiHH + " (Hongqiao)", "24 hours"]
    ],
    s4: "4. The walk, step by step (Pudong, metro)",
    s4b: [
      "Follow the 地铁 / Metro signs out of arrivals. The station sits between T1 and T2, not inside either terminal: 5–10 minutes with moving walkways.",
      "Tap a contactless card at the gate, or buy a paper QR ticket at the machine. Security comes first: bags on the belt, you walk through.",
      "Take the train toward 蟠祥路 (Panxiang Road) — that is the city direction. Pudong departures run the long route to 蟠祥路 (Panxiang Road); you do not change trains at 广兰路.",
      "Decide your exit letter before you get off. Exits are hundreds of metres apart, and the nearest one on a map is often the wrong side of the road."
    ],
    s5: "5. After the last train",
    s5b: "Two options run all night. The official taxi rank: T1 arrivals gate 11, T2 arrivals gate 25, staffed 24 hours. Or the night bus " + F.nightBus.name + ", " + F.nightBus.from + "–" + F.nightBus.to + ", ¥" + N.nightLo + "–" + N.nightHi + ". Do not accept a car from anyone who approaches you inside the arrivals hall.",
    s6: "6. Taking a taxi",
    s6b: [
      "Use the official rank only. Pudong: T1 arrivals gate 11, T2 gate 25. Hongqiao T2: just outside gates 3 and 4.",
      "Nobody legitimate recruits inside the hall. If someone asks “taxi?” while you are still inside, keep walking.",
      "Meter on, receipt at the end. Ask for 发票 (fapiao) — without it you have no case if the fare is wrong.",
      "App taxi: DiDi lives inside Alipay (Alipay › Transport › DiDi). Pickup is P1 bus level or P2 B2 at Pudong, P6/P7 at Hongqiao T2."
    ],
    s7: "7. Four things that catch people",
    s7b: [
      "A day pass does not cover the maglev or the Airport Link. One-day pass ¥" + N.pass1 + ", three-day pass ¥" + N.pass3 + ", metro only.",
      "The Airport Link only connects inside the station at Zhongchun Road. At Hongqiao T2, Jinghong Road and the single Pudong airport station (浦东1号2号航站楼) you exit and buy again.",
      "Line 2 has short-turn trains at weekday peaks. Back to Pudong Airport, board a train showing 浦东1号2号航站楼, not 广兰路.",
      "Same card in, same card out. Swapping devices halfway jams the gate."
    ],
    s8: "8. Questions people actually ask",
    faq: [
      ["Can I use a foreign bank card on the Shanghai metro?", "Yes. Visa, Mastercard, Amex, JCB and UnionPay work at the gate by tapping. They do not work at ticket machines — the machine is for cash and QR."],
      ["How much is the maglev, and when does it stop?", "¥" + N.mag + " one way, ¥" + N.magRet + " return, ¥" + N.magPass + " with a same-day flight ticket at the staffed maglev ticket centre, or by tapping a Shanghai transport card; ordinary machines charge ¥" + N.mag + ". Last train from Pudong " + N.magLast + "; from Longyang Road " + N.magLastLy + "."],
      ["What is the last train out of Pudong Airport?", "Metro Line 2 at 22:30, the Airport Link Line at 22:00, the maglev at 21:42. After that: taxi or the night bus."],
      ["Where do I get a taxi at Pudong Airport?", "T1 arrivals gate 11, T2 arrivals gate 25. Both are staffed and open 24 hours. Ignore anyone offering a car inside the hall."],
      ["Does Alipay work without a Chinese phone number?", "Yes. It accepts a foreign number and passport verification. WeChat Pay often needs an existing user to scan a QR code to open a new account."]
    ],
    trust: "Not official. Not run by Shanghai Metro, Alipay or WeChat. Fares and hours checked " + CHECKED + " — if a sign, a machine or an app disagrees with this page, they are right.",
    src: "Sources",
    srcs: [
      ["Shanghai Metro — fares, first and last trains", "https://www.shmetro.com/"],
      ["Shanghai Airport — maglev hours and fares", "https://www.shairport.com/pudong/cxf/index.html"],
      ["Alipay for international visitors", "https://global.alipay.com/"],
      ["WeChat Pay — foreign cards", "https://pay.weixin.qq.com/"]
    ],
    other: "Other languages",
    shareCopy: "Copy link", shareNative: "Share\u2026", shareDone: "Link copied", shareFail: "Copy it from the address bar",
    shareText: "Landing in Shanghai? Get online, pay, and ride into the city \u2014 the first 30 minutes, as pictures. Works offline.",
    appPath: "../index.html?lang=en"
  },
  ja: {
    lang: "ja", dir: "ja", htmlLang: "ja",
    title: "上海 到着キット — 着いたら、払って、乗る（オフライン対応）",
    desc: "浦東・虹橋空港から上海市内へ。ネット接続、支払い、地下鉄の乗り方、運賃、最終電車、タクシー乗り場、初めての人がつまずく点をまとめました。",
    h1: "着いたら、払って、乗る。",
    lede: "上海に着いてからの最初の30分ためのポケットガイド。一度開けばオフラインでも使えます。初めて上海に来る人向けに書いています。",
    appCta: "インタラクティブ版を開く",
    appNote: "オフライン対応。英語・日本語・韓国語。",
    s1: "1. ネットにつなぐ",
    s1b: [
      "空港Wi-Fi：無料ですが、パスポートを読み取るか発券機でパスワードを受け取ります。",
      "eSIM：出発前に設定してください。本国のSIMは切らないで。決済アプリはSMS認証が必要です。",
      "SIMカード：到着ロビーのサービスセンターで7日・15日・30日。"
    ],
    s2: "2. 支払い",
    s2b: [
      "自分のカードをタッチ。Visa・Mastercard・Amex・JCB・銀聯は改札にタッチするだけで入れます。アプリも登録も切符も不要。ほとんどの人はこれで足ります。",
      "Alipay。設定は約15分。外国の電話番号とパスポートで登録できます。飛行機に乗る前に。",
      "WeChat Pay。仕組みは同じですが、新規アカウントは既存ユーザーにQRコードをスキャンしてもらう必要があり、コードは数分で失効します。",
      "現金と紙の切符。今も有効です。小額紙幣を準備。現金対応の券売機もありますが、窓口は必ず対応。"
    ],
    s2fix: "本人確認が通らないとき：パスポートは平らな場所で反射なく撮り直し、VPNを切り、カードの氏名をパスポートと完全に一致させ、間違えたら一度止める。3〜5回失敗すると24時間ロックされます。",
    s3: "3. 空港から市内へ",
    th: ["手段", "時間", "運賃", "運行"],
    rows: [
      ["地下鉄2号線（浦東）", "人民広場まで60〜70分", "約" + F.fare(38) + "元", "06:00–22:30"],
      ["リニア＋地下鉄（浦東）", "龍陽路まで8分、そのあと2号線", N.mag + "元＋地下鉄運賃", "07:02–" + N.magLast],
      ["市域空港線（浦東）", F.link.minutes + "分、虹橋までのみ", N.link + "元", "06:00–22:00"],
      ["地下鉄2号線／10号線（虹橋）", "虹橋駅まで8分・市内まで25〜45分", F.fare(4) + "〜" + F.fare(23) + "元", F.hhmm(F.svc.sha.metro[0]) + "–" + F.hhmm(F.svc.sha.metro[1])],
      ["タクシー", "45〜60分", N.taxiPL + "〜" + N.taxiPH + "元（浦東）／" + N.taxiHL + "〜" + N.taxiHH + "元（虹橋）", "24時間"]
    ],
    s4: "4. 道のりを順番に（浦東・地下鉄）",
    s4b: [
      "到着口から「地铁／Metro」表示に従う。駅はT1とT2の間にあり、ターミナルの中ではありません。動く歩道を使って5〜10分。",
      "改札でタッチ決済カードを使うか、券売機で紙のQR券を買う。先に保安検査があります。荷物はベルトへ、人はゲートを通過。",
      "「蟠祥路方面」の列車に乗る。これが市内方面。浦東発は大交路なので広蘭路での乗り換えは不要です。",
      "降りる前に出口記号を決める。出口は数百メートル離れており、地図上の最短出口が道路の反対側のことがあります。"
    ],
    s5: "5. 終電のあと",
    s5b: "夜通し使える方法は2つ。公式タクシー乗り場（T1は到着11番ゲート、T2は25番ゲート、24時間・係員常駐）か、夜行バス「" + F.nightBus.name + "」" + F.nightBus.from + "〜" + F.nightBus.to + "・" + N.nightLo + "〜" + N.nightHi + "元。到着ロビーで声をかけてくる車には乗らないでください。",
    s6: "6. タクシーを使うなら",
    s6b: [
      "公式乗り場だけを使う。浦東：T1は到着11番ゲート、T2は25番ゲート。虹橋T2は3・4番ゲートのすぐ外。",
      "ロビー内で客を呼ぶ正規の運転手はいません。「タクシー？」と声をかけられても、そのまま進む。",
      "メーターを確認し、最後に「发票（領収書）」をもらう。なければ運賃のトラブルで証明できません。",
      "配車アプリ：DiDiはAlipayの中（Alipay › 交通 › DiDi）。乗車場所は浦東がP1（バス階）かP2（B2）、虹橋T2はP6/P7。"
    ],
    s7: "7. つまずきやすい4点",
    s7b: [
      "一日券はリニア・空港連絡線に使えない。一日券" + N.pass1 + "元、三日券" + N.pass3 + "元、地下鉄専用。",
      "空港連絡線の駅内乗換は中春路だけ。虹橋T2・景洪路・浦東空港駅（浦東1号2号航站楼）では一旦出て買い直し。",
      "2号線は平日ラッシュ時に区間運転も。浦東空港へ戻るなら前面が「浦東1号2号航站楼」の列車に。",
      "入場と出場は同じカード。途中で端末を替えると改札で止まります。"
    ],
    s8: "8. よく聞かれる質問",
    faq: [
      ["上海の地下鉄で海外カードは使えますか？", "使えます。Visa・Mastercard・Amex・JCB・銀聯は改札でタッチ。券売機では使えません（券売機は現金とQRのみ）。"],
      ["リニアの運賃と最終時刻は？", "片道" + N.mag + "元、往復" + N.magRet + "元、当日の搭乗券または上海交通カードで" + N.magPass + "元。浦東発の最終は" + N.magLast + "、龍陽路発は" + N.magLastLy + "。"],
      ["浦東空港の最終電車は何時ですか？", "地下鉄2号線22:30、市域空港線22:00、リニア" + N.magLast + "。それ以降はタクシーか夜行バス。"],
      ["浦東空港のタクシー乗り場はどこですか？", "T1は到着11番ゲート、T2は25番ゲート。いずれも24時間・係員常駐。ロビー内で車を勧める人は無視。"],
      ["中国の電話番号がなくてもAlipayは使えますか？", "使えます。外国の電話番号とパスポート認証で登録可能。WeChat Payは新規アカウントに既存ユーザーのスキャンが必要なことが多いです。"]
    ],
    trust: "非公式ガイドです。上海地下鉄・Alipay・WeChatの運営ではありません。運賃と時刻は" + F.checkedLocal.ja + "に確認。掲示・券売機・アプリと違う場合はそちらが正しいです。",
    src: "出典",
    srcs: [
      ["上海地鉄 — 運賃と首末班", "https://www.shmetro.com/"],
      ["上海機場 — リニアの時刻と運賃", "https://www.shairport.com/pudong/cxf/index.html"],
      ["Alipay 海外利用ガイド", "https://global.alipay.com/"],
      ["WeChat Pay — 海外カード", "https://pay.weixin.qq.com/"]
    ],
    other: "他の言語",
    shareCopy: "リンクをコピー", shareNative: "共有\u2026", shareDone: "コピーしました", shareFail: "アドレスバーからコピーしてください",
    shareText: "上海に着きますか？ネット接続・支払い・市内への移動\u2014最初の30分を画像で。オフラインでも使えます。",
    appPath: "../index.html?lang=ja"
  },
  ko: {
    lang: "ko", dir: "ko", htmlLang: "ko",
    title: "상하이 도착 키트 — 도착, 결제, 탑승 (오프라인 안내)",
    desc: "푸둥·훙차오 공항에서 시내로 가는 방법: 인터넷 연결, 결제, 지하철, 요금, 막차, 택시 승강장, 처음 오는 사람이 자주 걸리는 함정.",
    h1: "도착, 결제, 탑승.",
    lede: "상하이 도착 후 첫 30분을 위한 포켓 가이드. 한 번 열면 오프라인에서도 쓸 수 있고, 처음 오는 사람 기준으로 썼습니다.",
    appCta: "대화형 안내 열기",
    appNote: "오프라인 지원. 영어·일본어·한국어.",
    s1: "1. 인터넷 연결",
    s1b: [
      "공항 와이파이: 무료지만 여권을 스캔하거나 발권기에서 비밀번호를 받아야 합니다.",
      "eSIM: 출발 전에 설치하세요. 본국 SIM은 켜 두세요. 결제 앱은 SMS 인증이 필요합니다.",
      "SIM 카드: 도착홀 서비스센터에서 7·15·30일권."
    ],
    s2: "2. 결제",
    s2b: [
      "내 카드 태그. Visa, Mastercard, Amex, JCB, 유니온페이는 개찰구에 태그만 하면 됩니다. 앱도 계정도 표도 필요 없습니다. 대부분은 이것만으로 충분합니다.",
      "알리페이. 설정 약 15분, 외국 전화번호와 여권으로 등록할 수 있습니다. 비행기 타기 전에 하세요.",
      "위챗페이. 방식은 같지만 새 계정은 기존 사용자가 QR을 스캔해 줘야 하고, 코드는 몇 분 만에 만료됩니다.",
      "현금과 종이 승차권. 지금도 쓸 수 있습니다. 소액권 준비. 현금 되는 발매기도 있지만 창구는 항상 됩니다."
    ],
    s2fix: "본인 확인이 안 될 때: 여권은 평평한 곳에서 반사 없이 다시 찍고, VPN을 끄고, 카드 이름을 여권과 정확히 일치시키고, 틀리면 한 번 멈추세요. 3~5번 실패하면 24시간 잠깁니다.",
    s3: "3. 공항에서 시내로",
    th: ["수단", "시간", "요금", "운행"],
    rows: [
      ["지하철 2호선 (푸둥)", "인민광장까지 60~70분", "약 " + F.fare(38) + "위안", "06:00–22:30"],
      ["자기부상 + 지하철 (푸둥)", "룽양루까지 8분, 이후 2호선", N.mag + "위안 + 지하철 요금", "07:02–" + N.magLast],
      ["시역공항선 (푸둥)", F.link.minutes + "분, 훙차오까지만", N.link + "위안", "06:00–22:00"],
      ["지하철 2호선/10호선 (훙차오)", "훙차오역까지 8분, 시내까지 25~45분", F.fare(4) + "~" + F.fare(23) + "위안", F.hhmm(F.svc.sha.metro[0]) + "–" + F.hhmm(F.svc.sha.metro[1])],
      ["택시", "45~60분", N.taxiPL + "~" + N.taxiPH + "위안(푸둥) / " + N.taxiHL + "~" + N.taxiHH + "위안(훙차오)", "24시간"]
    ],
    s4: "4. 이동 경로, 순서대로 (푸둥, 지하철)",
    s4b: [
      "도착홀에서 地铁/Metro 표지를 따라가세요. 역은 T1과 T2 사이에 있고 터미널 안이 아닙니다. 무빙워크로 5~10분.",
      "개찰구에서 컨택리스 카드를 태그하거나 발매기에서 종이 QR 승차권을 사세요. 먼저 보안 검색이 있습니다. 가방은 벨트에, 사람은 게이트를 통과.",
      "판샹루 방면 열차를 타세요. 시내 방면입니다. 푸둥 출발은 장거리 운행이라 광란루에서 갈아탈 필요가 없습니다.",
      "내리기 전에 출구 알파벳을 정하세요. 출구는 수백 미터 떨어져 있고, 지도상 가장 가까운 출구가 도로 반대편인 경우가 많습니다."
    ],
    s5: "5. 막차 이후",
    s5b: "밤새 가능한 방법은 두 가지. 공식 택시 승강장(T1 도착 11번 게이트, T2 25번 게이트, 24시간 직원 상주) 또는 심야버스 " + F.nightBus.name + " " + F.nightBus.from + "~" + F.nightBus.to + ", " + N.nightLo + "~" + N.nightHi + "위안. 도착홀에서 다가와 차를 권하는 사람은 따르지 마세요.",
    s6: "6. 택시를 탄다면",
    s6b: [
      "공식 승강장만 이용하세요. 푸둥: T1 도착 11번 게이트, T2 25번 게이트. 훙차오 T2는 3·4번 게이트 바로 밖.",
      "홀 안에서 손님을 부르는 정식 기사는 없습니다. \"택시?\"라고 말을 걸어도 그냥 지나가세요.",
      "미터 확인, 마지막에 发票(영수증) 받기. 없으면 요금 문제 시 증명할 수 없습니다.",
      "호출 앱: DiDi는 알리페이 안에 있습니다(알리페이 › 교통 › DiDi). 승차 장소는 푸둥 P1(버스층) 또는 P2(B2), 훙차오 T2는 P6/P7."
    ],
    s7: "7. 자주 걸리는 네 가지",
    s7b: [
      "1일권은 자기부상·공항선에 쓸 수 없습니다. 1일권 " + N.pass1 + "위안, 3일권 " + N.pass3 + "위안, 지하철 전용.",
      "공항선 역내 환승은 중춘루뿐입니다. 훙차오 T2, 징훙루, 푸둥 공항역(푸둥 1·2 터미널)에서는 나가서 다시 사야 합니다.",
      "2호선은 평일 출퇴근 시간에 단거리 열차가 있습니다. 푸둥 공항으로 갈 때는 앞면이 푸둥 1·2 터미널인 열차를 타세요.",
      "입장과 퇴장은 같은 카드로. 중간에 기기를 바꾸면 개찰구에서 막힙니다."
    ],
    s8: "8. 자주 묻는 질문",
    faq: [
      ["상하이 지하철에서 해외 카드를 쓸 수 있나요?", "네. Visa, Mastercard, Amex, JCB, 유니온페이는 개찰구에서 태그하면 됩니다. 발매기에서는 쓸 수 없습니다(발매기는 현금과 QR만)."],
      ["자기부상 요금과 막차 시간은?", "편도 " + N.mag + "위안, 왕복 " + N.magRet + "위안, 당일 탑승권이나 상하이 교통카드로 " + N.magPass + "위안. 푸둥 출발 막차 " + N.magLast + ", 룽양루 출발 " + N.magLastLy + "."],
      ["푸둥공항 막차는 몇 시인가요?", "지하철 2호선 22:30, 시역공항선 22:00, 자기부상 " + N.magLast + ". 이후에는 택시나 심야버스."],
      ["푸둥공항 택시 승강장은 어디인가요?", "T1 도착 11번 게이트, T2 25번 게이트. 모두 24시간 운영하며 직원이 안내합니다. 홀 안에서 차를 권하는 사람은 무시하세요."],
      ["중국 전화번호 없이 알리페이를 쓸 수 있나요?", "네. 외국 전화번호와 여권 인증으로 등록할 수 있습니다. 위챗페이는 새 계정에 기존 사용자의 스캔이 필요한 경우가 많습니다."]
    ],
    trust: "비공식 안내입니다. 상하이 지하철·알리페이·위챗 운영이 아닙니다. 요금과 시간은 " + F.checkedLocal.ko + " 확인. 안내판·발매기·앱과 다르면 그것이 맞습니다.",
    src: "출처",
    srcs: [
      ["상하이 지하철 — 요금·첫차/막차", "https://www.shmetro.com/"],
      ["상하이공항 — 자기부상 시간·요금", "https://www.shairport.com/pudong/cxf/index.html"],
      ["알리페이 해외 이용 안내", "https://global.alipay.com/"],
      ["위챗페이 — 해외 카드", "https://pay.weixin.qq.com/"]
    ],
    other: "다른 언어",
    shareCopy: "링크 복사", shareNative: "공유\u2026", shareDone: "복사했습니다", shareFail: "주소창에서 복사하세요",
    shareText: "상하이에 오시나요? 인터넷 연결, 결제, 시내 이동 \u2014 첫 30분을 그림으로. 오프라인에서도 됩니다.",
    appPath: "../index.html?lang=ko"
  }
};

function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}
function ul(items) {
  return "<ul>" + items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>";
}
function table(c) {
  return "<table><thead><tr>" + c.th.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
    "</tr></thead><tbody>" + c.rows.map(function (r) {
      return "<tr>" + r.map(function (cell, i) { return i === 0 ? "<th scope=\"row\">" + esc(cell) + "</th>" : "<td>" + esc(cell) + "</td>"; }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
}
function page(c) {
  var canon = BASE + "/" + c.dir + "/";
  var alts = ["en", "ja", "ko"].map(function (l) {
    return '<link rel="alternate" hreflang="' + l + '" href="' + BASE + "/" + l + '/">';
  }).join("\n  ") + '\n  <link rel="alternate" hreflang="x-default" href="' + BASE + '/en/">';

  var faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.map(function (q) {
      return { "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } };
    })
  };
  var appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Shanghai Landing Kit",
    url: BASE + "/",
    applicationCategory: "TravelApplication",
    operatingSystem: "Any",
    inLanguage: ["en", "ja", "ko"],
    description: c.desc,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  };

  return '<!DOCTYPE html>\n<html lang="' + c.htmlLang + '">\n<head>\n  <meta charset="UTF-8">\n' +
    /* Static pages carry their own inline <style> and share <script> plus
       JSON-LD, so script/style must allow unsafe-inline here. No user input is
       interpolated into either — the CSP still blocks mixed content, framing
       and third-party endpoints. */
    '  <meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' \'unsafe-inline\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data:; connect-src \'none\'; object-src \'none\'; base-uri \'self\'">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    '  <title>' + esc(c.title) + '</title>\n' +
    '  <meta name="description" content="' + esc(c.desc) + '">\n' +
    '  <link rel="canonical" href="' + canon + '">\n  ' + alts + '\n' +
    '  <meta property="og:type" content="article">\n' +
    '  <meta property="og:title" content="' + esc(c.title) + '">\n' +
    '  <meta property="og:description" content="' + esc(c.desc) + '">\n' +
    '  <meta property="og:url" content="' + canon + '">\n' +
    '  <meta property="og:image" content="' + BASE + '/og.png">\n' +
    '  <meta name="twitter:card" content="summary_large_image">\n' +
    '  <link rel="icon" type="image/svg+xml" href="../icons/icon.svg">\n' +
    '  <script type="application/ld+json">' + JSON.stringify(appLd) + '</script>\n' +
    '  <script type="application/ld+json">' + JSON.stringify(faqLd) + '</script>\n' +
    '  <style>\n' + CSS + '\n  </style>\n</head>\n<body>\n<main>\n' +
    '  <p class="kicker">Shanghai Landing Kit</p>\n' +
    '  <h1>' + esc(c.h1) + '</h1>\n' +
    '  <p class="lede">' + esc(c.lede) + '</p>\n' +
    '  <p><a class="cta" href="' + c.appPath + '">' + esc(c.appCta) + '</a> <span class="note">' + esc(c.appNote) + '</span></p>\n' +
    '  <h2>' + esc(c.s1) + '</h2>\n' + ul(c.s1b) +
    '  <h2>' + esc(c.s2) + '</h2>\n' + ul(c.s2b) + '<p>' + esc(c.s2fix) + '</p>\n' +
    '  <h2>' + esc(c.s3) + '</h2>\n' + table(c) +
    '  <h2>' + esc(c.s4) + '</h2>\n' + ul(c.s4b) +
    '  <h2>' + esc(c.s5) + '</h2>\n<p>' + esc(c.s5b) + '</p>\n' +
    '  <h2>' + esc(c.s6) + '</h2>\n' + ul(c.s6b) +
    '  <h2>' + esc(c.s7) + '</h2>\n' + ul(c.s7b) +
    '  <h2>' + esc(c.s8) + '</h2>\n' +
    c.faq.map(function (q) {
      return '  <h3>' + esc(q[0]) + '</h3>\n  <p>' + esc(q[1]) + '</p>';
    }).join("\n") +
    '\n  <div class="share"><button id="shc" type="button">' + esc(c.shareCopy) + '</button>' +
    '<button id="shn" type="button">' + esc(c.shareNative) + '</button><span id="shm" role="status" aria-live="polite"></span></div>\n' +
    '  <h2>' + esc(c.src) + '</h2>\n  <ul class="srcs">' +
    c.srcs.map(function (s) { return '<li><a href="' + s[1] + '" rel="noopener">' + esc(s[0]) + '</a></li>'; }).join("") +
    '</ul>\n' +
    '  <p class="trust">' + esc(c.trust) + '</p>\n' +
    '  <nav class="langs">' + esc(c.other) + ': ' +
    ["en", "ja", "ko"].map(function (l) {
      return '<a href="../' + l + '/" hreflang="' + l + '">' + l.toUpperCase() + '</a>';
    }).join(" · ") + '</nav>\n' +
    '</main>\n<script>\n' + SHARE_JS(c) + '\n</script>\n</body>\n</html>\n';
}

function SHARE_JS(c) {
  return [
    "(function(){",
    "  var u = location.href.split('#')[0];",
    "  var c = document.getElementById('shc'), n = document.getElementById('shn'), m = document.getElementById('shm');",
    "  if (!navigator.share) n.hidden = true;",
    "  c.addEventListener('click', function(){",
    "    if (navigator.clipboard && navigator.clipboard.writeText) {",
    "      navigator.clipboard.writeText(u).then(function(){ m.textContent = " + JSON.stringify(c.shareDone) + "; },",
    "        function(){ m.textContent = " + JSON.stringify(c.shareFail) + "; });",
    "    } else { m.textContent = " + JSON.stringify(c.shareFail) + "; }",
    "  });",
    "  n.addEventListener('click', function(){",
    "    navigator.share({ title: document.title, text: " + JSON.stringify(c.shareText) + ", url: u }).catch(function(){});",
    "  });",
    "})();"
  ].join("\n");
}

var CSS = [
  ":root { color-scheme: light dark; }",
  "body { margin: 0; padding: 0 1.1rem 4rem; font: 17px/1.65 -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Hiragino Sans', 'Noto Sans KR', 'PingFang SC', sans-serif; max-width: 44rem; margin-inline: auto; }",
  "h1 { font-size: 2.1rem; line-height: 1.2; letter-spacing: -.02em; margin: .2rem 0 .6rem; }",
  "h2 { font-size: 1.25rem; margin: 2.2rem 0 .5rem; }",
  "h3 { font-size: 1.02rem; margin: 1.3rem 0 .25rem; }",
  ".kicker { font-size: .8rem; letter-spacing: .08em; text-transform: uppercase; opacity: .7; margin: 1.6rem 0 0; }",
  ".lede { font-size: 1.05rem; }",
  ".cta { display: inline-block; padding: .7rem 1.1rem; border-radius: 12px; background: #1D4ED8; color: #fff; text-decoration: none; font-weight: 600; }",
  ".note { font-size: .85rem; opacity: .75; margin-left: .5rem; }",
  "ul { padding-left: 1.2rem; } li { margin: .35rem 0; }",
  "table { width: 100%; border-collapse: collapse; font-size: .92rem; margin: .6rem 0; }",
  "th, td { text-align: left; padding: .5rem .5rem; border-bottom: 1px solid rgba(128,128,128,.3); vertical-align: top; }",
  "thead th { font-size: .8rem; text-transform: uppercase; letter-spacing: .04em; opacity: .7; }",
  ".trust { font-size: .85rem; opacity: .75; margin-top: 2rem; }",
  ".srcs a, .langs a { color: #1D4ED8; }",
  ".share { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; margin: 2rem 0 0; }",
  ".share button { font: inherit; font-weight: 600; padding: .6rem 1rem; border-radius: 999px; border: 1px solid #1D4ED8; background: transparent; color: #1D4ED8; cursor: pointer; }",
  ".share #shc { background: #1D4ED8; color: #fff; }",
  ".share span { font-size: .88rem; opacity: .8; }",
  "@media (prefers-color-scheme: dark) { body { background: #0E1117; color: #F2F5F9; } .cta { background: #7AA2FF; color: #0E1117; } .srcs a, .langs a { color: #7AA2FF; } }"
].join("\n");

["en", "ja", "ko"].forEach(function (l) {
  var dir = path.join(ROOT, l);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(C[l]));
});

var urls = ["en", "ja", "ko"].map(function (l) {
  return "  <url>\n    <loc>" + BASE + "/" + l + "/</loc>\n    <lastmod>" + CHECKED_ISO + "</lastmod>\n" +
    "    <changefreq>monthly</changefreq>\n    <priority>" + (l === "en" ? "1.0" : "0.9") + "</priority>\n  </url>";
}).join("\n");
fs.writeFileSync(path.join(ROOT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "\n</urlset>\n");

/* AI answer engines read robots.txt for permission, not just for exclusion. */
var bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-Web", "anthropic-ai",
  "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot", "Amazonbot", "Bingbot", "DuckDuckBot"];
var robots = "# Overseas search engines and AI answer engines are explicitly welcome.\n" +
  bots.map(function (b) { return "User-agent: " + b + "\nAllow: /\n"; }).join("\n") +
  "\nUser-agent: *\nAllow: /\n\nSitemap: " + BASE + "/sitemap.xml\n";
fs.writeFileSync(path.join(ROOT, "robots.txt"), robots);

console.log("built /en /ja /ko + sitemap.xml + robots.txt for base " + BASE);
