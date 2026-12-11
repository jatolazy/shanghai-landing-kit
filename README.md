# Shanghai Landing Kit · 上海落地通

**English** · [中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

A tiny offline web app that helps **first-time foreign visitors** land in Shanghai and immediately handle three things: get connected, set up payment, and ride the metro — without reading walls of text.

Built as a static PWA (no build step, no backend, no framework). After one visit it works fully offline. Available in **English / 日本語 / 한국어**.

> **Not official.** Not run by Shanghai Metro, Alipay or WeChat. Facts were last checked **10 Dec 2026** — if a sign or machine disagrees, the machine is right.

## Live

- **Public (recommended, no share code):** <https://jatolazy.github.io/shanghai-landing-kit/>
- **Hosted mirror:** <https://shanghai-landing-kit.app.workbuddy.host/?sharecode=OYZOTSFAPQ>

The `sharecode` is part of the mirror URL — the host returns 403 without it, so always copy the full link. Language deep links: `&lang=en`, `&lang=ja`, `&lang=ko` (these are what the printed QR codes point at).

---

## Why it exists

Arriving at Pudong or Hongqiao, the hardest part is the first 30 minutes: payment apps want passport verification, ticket machines have no English, and there is no YouTube in mainland China to watch a tutorial. This app replaces paragraphs with **pictures, red-box callouts, and a tap-through simulator**, so a tired traveller with luggage can act instead of read.

Design principles:

- **Pictures over paragraphs** — each screen is a caption + an annotated illustration, plus a real 2026 photo where one exists.
- **Practise before the queue** — a 5-step ticket-machine simulator makes mistakes cost nothing.
- **Big, readable, tappable** — 3 text sizes (17 / 19.5 / 22 px), 52 px touch targets, high-contrast mode, reduced-motion support.
- **Works with no signal** — service worker caches the whole app (~430 KB including photos).
- **Phone-handed-to-staff cards** — large Chinese phrases to show to metro staff.

---

## Features

| Screen | What it covers |
|---|---|
| **Start** | 3-step checklist: get online → choose payment → ride |
| **Ride** | Airport→city options with fares/times, security check, exit letters, maglev ticket rules, 4 common traps |
| **Pay** | Tap-card → Alipay → WeChat → cash, sorted by setup time; identity-check failure fixes |
| **Practise** | 5-step ticket machine simulator + gate tapping animation |
| **Help** | Show-to-staff Chinese cards, reverse-point cards, hotlines, and a **feedback form** |

Everything is rendered from `js/i18n.js` — three visitor languages, one renderer, no per-language HTML pages except the static SEO mirrors in `/en /ja /ko`. A Chinese UI ships as a separate overlay in `js/i18n.zh.js` (missing keys fall back to English); it is for the people who hand the phone over, not a fourth visitor language.

---

## Run locally

```bash
git clone https://github.com/jatolazy/shanghai-landing-kit.git
cd shanghai-landing-kit
python3 -m http.server 8080
# open http://localhost:8080/index.html
```

Any static server works (Nginx, `npx serve`, GitHub Pages, Cloudflare Pages). There is **no build step**.

## Deploy

- **GitHub Pages**: serve the repository root on `master`. Pushing is enough — Pages rebuilds in about a minute.
- **Any static host**: point the root at this directory, publish `index.html`.
- `manifest.json` + `sw.js` are included for PWA install and offline use. The service worker serves cache-first; **bump `CACHE` in `sw.js` on every change** or returning visitors will keep the old build.

## Configure feedback

The Help screen has an in-app form. Submissions are **persisted to a WorkBuddy Cloud Service database** (the `feedback` table, anonymous insert), with **email forwarding via [FormSubmit.co](https://formsubmit.co/) as a fallback** if the cloud write fails.

All settings live in `js/config.js`:

- `cloud` — the public config (`endpoint`, `oauthRelayBaseUrl`, `publishableKey`) of the WorkBuddy Cloud Service environment. Visitors can submit feedback without signing in; RLS allows anonymous `INSERT` only, so no one can read or delete other people's messages.
- `feedbackToken` — the **invisible-email** random string FormSubmit issues so your mailbox never appears in the source. Submit any test form once, open the confirmation mail, and it gives you the string. Leave it empty to disable the email fallback (cloud writes still work).
- `repoUrl` — (optional) shows a "report on GitHub" link under the form.

**If you fork this repo**: the shipped `cloud` config belongs to the original app and its Origin is locked to the original domain — cloud writes will be rejected on your domain. Remove the `cloud` block to use the FormSubmit-only path, then POST one test form to `https://formsubmit.co/<your@email>`, click the confirmation link, and paste the random string from that mail into `feedbackToken`. Never commit the address itself.

No personal data is tracked. The app stores only the message text, an optional reply email, chosen category/language, and the current tab.

## Photos and attribution

Real photographs are from **Wikimedia Commons** under CC BY 4.0 / CC BY-SA 4.0, cropped and resized to 800 px. Authors and licence links are shown inside the app (Ride / Pay / Practise screens). The modified images are shared under the same licence. Vector figures are drawn in-repo and are original work.

## Contributing

Contributions are welcome — especially **fact corrections** (fares, rules, hours) and translations. See [CONTRIBUTING.md](CONTRIBUTING.md). If you are a traveller and something was confusing on the ground, open an issue using the template, or use the in-app form.

## License

MIT — see [LICENSE](LICENSE). Photo assets keep their original CC licences.
