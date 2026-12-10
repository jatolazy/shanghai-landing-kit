# Contributing · 参与贡献 · コントリビュート · 기여하기

[English](#english) · [中文](#中文) · [日本語](#日本語) · [한국어](#한국어)

---

## English


Thanks for helping travellers land in Shanghai. This project is deliberately small and build-free, so contributions are easy.

## The most valuable contribution: fix a fact

Fares, rules and hours change. If you spot something outdated, open a **"A fact is outdated"** issue with a photo of the sign or an official link. That is more useful than code.

## Code / content changes

- **No build step.** Edit the files directly.
- **All user-facing text lives in `js/i18n.js`** as `{ en, ja, ko }`. Never hard-code a sentence in `app.js` — call `t("key")` instead.
- **Screen layout / behaviour** lives in `js/app.js` (`renderHome`, `renderRide`, `renderPay`, `renderPractice`, `renderHelp`).
- **Styles** live in `css/style.css`. Sizes are `rem`-based so the in-app "Aa" control scales everything.
- **After changing any asset**, bump `CACHE` in `sw.js` so returning visitors get the update.

## Adding a translation

Copy an existing block in `js/i18n.js`, translate all three fields, and add the language chip in `render()` in `app.js` plus its option in `boot()`.

## Design rules (keep these)

- Pictures and red-box callouts over paragraphs.
- 52 px minimum touch targets; `rem` font sizes; visible `:focus-visible`.
- Test at all three text sizes and in high-contrast mode.

## Feedback form / email

`js/config.js` controls the recipient via `feedbackEmail`. Do **not** commit a real personal email if you are contributing a fork — leave the placeholder. Fork owners can set their own address (see README).

## Pull requests

Keep them small and focused. Describe what a traveller gains. Include before/after screenshots for visual changes.

---

## 中文

感谢你帮助落地上海的旅客。这个项目刻意保持很小、零构建，所以贡献很容易。

### 最有价值的贡献：纠正一个事实

票价、规则、营业时间会变。发现过时的地方，请用「A fact is outdated」模板提 issue，附上现场标识照片或官方链接——这比代码有用得多。

### 代码 / 内容改动

- **没有构建步骤**，直接改文件。
- **所有面向用户的文案都在 `js/i18n.js`**，格式为 `{ en, ja, ko }`。不要在 `app.js` 里硬编码句子——用 `t("key")`。
- **界面结构与行为**在 `js/app.js`（`renderHome`、`renderRide`、`renderPay`、`renderPractice`、`renderHelp`）。
- **样式**在 `css/style.css`，尺寸基于 `rem`，这样应用内的「Aa」控件能整体缩放。
- **改动任何资源后**，递增 `sw.js` 里的 `CACHE`，否则回访用户拿不到更新。

### 新增一种语言

复制 `js/i18n.js` 里现有的一个区块，翻译全部字段，再在 `app.js` 的 `render()` 里加语言按钮、在 `boot()` 里加对应选项。

### 设计规则（请保持）

- 图片和红框标注优先于大段文字。
- 触控区不小于 52 px；字号用 `rem`；`:focus-visible` 必须可见。
- 在三种字号和高对比模式下都要测。

### 反馈表单 / 邮件

`js/config.js` 通过 `feedbackEmail` 控制收件地址。提交 fork 时**不要**提交真实个人邮箱——保留占位符。fork 所有者可以设自己的地址（见 README）。

### Pull Request

保持小而聚焦。说明旅客能得到什么。视觉改动请附前后截图。

---

## 日本語

上海に着く旅行者を助けてくださりありがとうございます。このプロジェクトは意図的に小さく、ビルド不要にしているので、貢献は簡単です。

### いちばん価値のある貢献：事実の訂正

運賃・規則・営業時間は変わります。古い箇所を見つけたら「A fact is outdated」テンプレートでissueを立て、現場の表示写真か公式リンクを添えてください。コードよりずっと役に立ちます。

### コード / コンテンツの変更

- **ビルド工程はありません**。ファイルを直接編集します。
- **ユーザー向けの文言はすべて `js/i18n.js`** に `{ en, ja, ko }` で書きます。`app.js` に文章を直書きせず、`t("key")` を呼んでください。
- **画面の構造と挙動**は `js/app.js`（`renderHome`、`renderRide`、`renderPay`、`renderPractice`、`renderHelp`）。
- **スタイル**は `css/style.css`。サイズは `rem` 基準なので、アプリ内の「Aa」で全体が拡縮します。
- **アセットを変更したら**、`sw.js` の `CACHE` を上げてください。上げないと再訪者に反映されません。

### 言語を追加する

`js/i18n.js` の既存ブロックをコピーして全フィールドを翻訳し、`app.js` の `render()` に言語チップを、`boot()` に選択肢を追加します。

### デザインルール（守ってください）

- 文章より図と赤枠の注釈。
- タップ領域は最小 52 px、フォントは `rem`、`:focus-visible` を見えるように。
- 3段階の文字サイズとハイコントラストモードで確認する。

### フィードバックフォーム / メール

`js/config.js` の `feedbackEmail` が宛先を決めます。forkして貢献する場合は**実際の個人メールをコミットしないでください**。プレースホルダーのままにします。forkの所有者は自分のアドレスを設定できます（README参照）。

### プルリクエスト

小さく焦点を絞ってください。旅行者が何を得るのかを書いてください。見た目の変更には前後のスクリーンショットを添えてください。

---

## 한국어

상하이에 도착하는 여행자를 도와주셔서 감사합니다. 이 프로젝트는 의도적으로 작고 빌드가 없어서 기여하기 쉽습니다.

### 가장 가치 있는 기여: 사실 정정

요금·규칙·운영 시간은 바뀝니다. 오래된 부분을 발견하면 "A fact is outdated" 템플릿으로 이슈를 열고 현장 표지판 사진이나 공식 링크를 첨부해 주세요. 코드보다 훨씬 유용합니다.

### 코드 / 콘텐츠 변경

- **빌드 단계가 없습니다.** 파일을 직접 수정하세요.
- **모든 사용자 문구는 `js/i18n.js`**에 `{ en, ja, ko }` 형태로 있습니다. `app.js`에 문장을 직접 쓰지 말고 `t("key")`를 호출하세요.
- **화면 구조와 동작**은 `js/app.js`(`renderHome`, `renderRide`, `renderPay`, `renderPractice`, `renderHelp`).
- **스타일**은 `css/style.css`. 크기가 `rem` 기준이라 앱 내 "Aa" 컨트롤로 전체가 확대·축소됩니다.
- **자산을 바꾼 뒤에는** `sw.js`의 `CACHE`를 올리세요. 올리지 않으면 재방문자에게 반영되지 않습니다.

### 언어 추가하기

`js/i18n.js`의 기존 블록을 복사해 모든 필드를 번역하고, `app.js`의 `render()`에 언어 칩을, `boot()`에 해당 옵션을 추가하세요.

### 디자인 규칙(지켜 주세요)

- 문단보다 그림과 빨간 박스 표시.
- 터치 영역 최소 52 px, 글꼴 크기는 `rem`, `:focus-visible`은 보이게.
- 세 가지 글자 크기와 고대비 모드에서 모두 확인하세요.

### 피드백 양식 / 이메일

`js/config.js`의 `feedbackEmail`이 수신 주소를 정합니다. 포크해서 기여할 때는 **실제 개인 이메일을 커밋하지 마세요**. 플레이스홀더를 그대로 두세요. 포크 소유자는 자기 주소를 설정할 수 있습니다(README 참고).

### 풀 리퀘스트

작고 집중적으로 유지하세요. 여행자가 무엇을 얻는지 설명하세요. 시각적 변경에는 전후 스크린샷을 포함하세요.

---

[← README](README.md)
