# Shanghai Landing Kit · 上海落地通

[English](README.md) · **中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

一个极小的**离线网页应用**，帮**第一次来上海的外国游客**落地后立刻解决三件事：**联网、支付、坐地铁**——不用读大段文字。

纯静态 PWA：无构建、无后端、无框架。访问一次之后完全离线可用。支持**英语 / 日语 / 韩语**三种界面语言。

> **非官方项目**。与上海地铁、支付宝、微信均无关系。事实核对截止 **2026 年 12 月 10 日**——如果页面说法和现场标识或机器不一致，以现场为准。

## 线上地址

- **公开站（推荐，无需分享码）**：<https://jatolazy.github.io/shanghai-landing-kit/>
- **托管镜像**：<https://shanghai-landing-kit.app.workbuddy.host/?sharecode=OYZOTSFAPQ>

镜像地址的 `sharecode` 是 URL 的一部分，缺了会返回 403，所以复制时请带上完整链接。语言直链：`&lang=en`、`&lang=ja`、`&lang=ko`（印刷二维码指向的就是这几条）。

---

## 为什么做这个

落地浦东或虹桥，最难的是最初 30 分钟：支付 App 要求护照实名、售票机没有英文、中国大陆用不了 YouTube 看教程。这个应用用**图片、红框标注、可以点着练的模拟器**替代大段文字，让拖着行李、已经很累的旅客**直接动手**，而不是读说明。

设计原则：

- **图优于文**——每屏都是「一句话说明 + 一张带标注的图」，有实拍的地方再配 2026 年真照片。
- **排队之前先练**——5 步售票机模拟器，点错了没有任何代价。
- **大、清楚、好点**——3 档字号（17 / 19.5 / 22 px），52 px 触控区，高对比模式，支持减少动效。
- **没信号也能用**——Service Worker 缓存整个应用（含照片约 430 KB）。
- **递给工作人员看的中文大字卡**——不用会说中文也能求助。

---

## 功能

| 页面 | 内容 |
|---|---|
| **Start** | 三步清单：联网 → 选支付 → 坐地铁 |
| **Ride** | 机场进城的各种方式（票价/耗时）、安检、出口字母、磁浮票制、4 个常见坑 |
| **Pay** | 拍卡 → 支付宝 → 微信 → 现金，按开通耗时排序；实名核验失败的补救 |
| **Practise** | 5 步售票机模拟器 + 闸机刷卡动画 |
| **Help** | 中文大字求助卡、反向指路卡、热线电话，以及**反馈表单** |

所有文案都从 `js/i18n.js` 渲染，一套渲染层跑英日韩三语；除了 `/en /ja /ko` 这三个给搜索引擎看的静态镜像页，没有其他分语言页面。中文界面是单独一层 `js/i18n.zh.js` 叠加（缺键回退英文），给递手机的那一方看，不算第四个游客语种。

---

## 本地运行

```bash
git clone https://github.com/jatolazy/shanghai-landing-kit.git
cd shanghai-landing-kit
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080/index.html
```

任何静态服务器都行（Nginx、`npx serve`、GitHub Pages、Cloudflare Pages）。**没有构建步骤**。

## 部署

- **GitHub Pages**：在 `master` 分支根目录发布。推上去就行，Pages 大约一分钟自动重建。
- **其他静态托管**：把根目录指向本目录，入口 `index.html`。
- 已带 `manifest.json` + `sw.js`，支持 PWA 安装和离线。Service Worker 走缓存优先，**每次改动都要递增 `sw.js` 里的 `CACHE`**，否则回访用户会一直看到旧版。

## 配置反馈

Help 页有个表单。提交会**写入 WorkBuddy 云服务的数据库**（`feedback` 表，允许匿名插入）；云写入失败时**兜底走 [FormSubmit.co](https://formsubmit.co/) 转发到邮箱**。

所有配置都在 `js/config.js`：

- `cloud` —— WorkBuddy 云服务环境的公开配置（`endpoint`、`oauthRelayBaseUrl`、`publishableKey`）。游客无需登录即可提交；行级安全策略只开放匿名 `INSERT`，因此任何人都读不到、删不掉别人的留言。
- `feedbackToken` —— FormSubmit 的**隐形邮箱**随机串，有了它你的邮箱地址不会出现在任何源码里。随便提交一次测试表单，在收到的确认邮件里就能拿到这串字符。留空则关闭邮件兜底（云端写入仍然可用）。
- `repoUrl` ——（可选）在表单下方显示「在 GitHub 上反馈」链接。

**如果你 fork 了本仓库**：随仓库发布的 `cloud` 配置属于原项目，其来源域名被锁定在原域名上——在你的域名下写入会被拒绝。请删掉 `cloud` 块改用纯 FormSubmit 通道，然后向 `https://formsubmit.co/你的邮箱` 提交一次测试表单，点确认链接，把确认邮件里那串随机字符填进 `feedbackToken`。**不要把邮箱地址本身提交进仓库。**

不追踪任何个人数据。应用只保存留言正文、可选的回复邮箱、选择的分类/语言，以及当前所在页面。

## 照片与署名

实拍照片来自 **Wikimedia Commons**，采用 CC BY 4.0 / CC BY-SA 4.0 许可，经裁剪缩放至 800 px。作者与许可链接在应用内（Ride / Pay / Practise 页）标注，修改后的图片按原许可共享。矢量图示为仓库内原创绘制。

## 参与贡献

欢迎贡献——尤其是**事实纠错**（票价、规则、营业时间）和翻译。参见 [CONTRIBUTING.md](CONTRIBUTING.md)。如果你是游客、在现场遇到了看不懂的地方，可以按模板提 issue，或者直接用应用内表单反馈。

## 许可

代码 MIT，见 [LICENSE](LICENSE)；照片素材保留各自原有的 CC 许可。
