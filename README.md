# Shanghai Landing Kit · 上海落地通

A tiny offline web app that helps **first-time foreign visitors** land in Shanghai and immediately handle three things: get connected, set up payment, and ride the metro — without reading walls of text.

Built as a static PWA (no build step, no backend, no framework). After one visit it works fully offline. Available in **English / 日本語 / 한국어**.

> **Not official.** Not run by Shanghai Metro, Alipay or WeChat. Facts were last checked **10 Dec 2026** — if a sign or machine disagrees, the machine is right.

## Live

<https://shanghai-landing-kit.app.workbuddy.host/?sharecode=OYZOTSFAPQ>

The `sharecode` is part of the URL — the host returns 403 without it, so always copy the full link. Language deep links: `&lang=en`, `&lang=ja`, `&lang=ko` (these are what the printed QR codes point at).

---

## Why it exists

Arriving at Pudong or Hongqiao, the hardest part is the first 30 minutes: payment apps want passport verification, ticket machines have no English, and there is no YouTube in mainland China to watch a tutorial. This app replaces paragraphs with **pictures, red-box callouts, and a tap-through simulator**, so a tired traveller with luggage can act instead of read.

Design principles:
- **Pictures over paragraphs** — each screen is a caption + an annotated illustration.
- **Practise before the queue** — a 5-step ticket-machine simulator makes mistakes cost nothing.
- **Big, readable, tappable** — 3 text sizes (17 / 19.5 / 22 px), 52 px touch targets, high-contrast mode, reduced-motion support.
- **Works with no signal** — service worker caches the whole app.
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

---

## Run locally

```bash
git clone <your-repo-url>
cd shanghai-landing-kit
python3 -m http.server 8080
# open http://localhost:8080/index.html
```

Any static server works (Nginx, `npx serve`, GitHub Pages, Cloudflare Pages). There is **no build step**.

## Deploy

- **Cloudflare Pages** / **GitHub Pages**: point the root at this directory, publish `index.html`.
- A `manifest.json` + `sw.js` are included for PWA install and offline use. Service worker serves from cache first; bump `CACHE` in `sw.js` when you change files.

## Configure feedback

The Help screen has an in-app form. Submissions are **persisted to a WorkBuddy Cloud Service database** (the `feedback` table, anonymous insert), with **email forwarding via [FormSubmit.co](https://formsubmit.co/) as a fallback** if the cloud write fails.

All settings live in `js/config.js`:

- `cloud` — the public config (`endpoint`, `oauthRelayBaseUrl`, `publishableKey`) of the WorkBuddy Cloud Service environment. Visitors can submit feedback without signing in; RLS allows anonymous `INSERT` only, so no one can read or delete other people's messages. Data is viewable in the WorkBuddy cloud-service management panel.
- `feedbackEmail` — address for the email fallback. If you remove the `cloud` block, the form falls back entirely to FormSubmit.
- `repoUrl` — (optional) shows a "report on GitHub" link under the form.

**If you fork this repo**: the shipped `cloud` config belongs to the original app and its Origin is locked to the original domain — cloud writes will be rejected on your domain. Remove the `cloud` block to use the FormSubmit-only path, then set `feedbackEmail` to your own address. On the first FormSubmit delivery, click the confirmation link sent to that address once to activate it.

No personal data is tracked. The app stores only the message text, an optional reply email, chosen category/language, and the current tab.

## Contributing

Contributions are welcome — especially **fact corrections** (fares, rules, hours) and translations. See [CONTRIBUTING.md](CONTRIBUTING.md). If you are a traveller and something was confusing on the ground, open an issue using the template, or use the in-app form.

## License

MIT — see [LICENSE](LICENSE).
