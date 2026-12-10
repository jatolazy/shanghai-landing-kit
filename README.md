# Shanghai Landing Kit · 上海落地通

A tiny offline web app that helps **first-time foreign visitors** land in Shanghai and immediately handle three things: get connected, set up payment, and ride the metro — without reading walls of text.

Built as a static PWA (no build step, no backend, no framework). After one visit it works fully offline. Available in **English / 日本語 / 한국어**.

> **Not official.** Not run by Shanghai Metro, Alipay or WeChat. Facts were last checked **10 Dec 2026** — if a sign or machine disagrees, the machine is right.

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

The Help screen has an in-app form that forwards messages to your email via [FormSubmit.co](https://formsubmit.co/) — no backend needed.

1. Open `js/config.js`.
2. Set `feedbackEmail` to the address that should receive messages.
3. (Optional) Set `repoUrl` to this repo's URL to show a "report on GitHub" link under the form.
4. Submit one test message from the deployed page. FormSubmit sends a confirmation email to that address the first time — click the link once to activate delivery. After that, submissions arrive normally.

Set `feedbackEmail` to a placeholder (the default) to disable the form cleanly — the app will tell users feedback isn't set up on this copy.

No personal data is stored or tracked. The app sends only the message text, an optional reply email, and the chosen category/language.

## Contributing

Contributions are welcome — especially **fact corrections** (fares, rules, hours) and translations. See [CONTRIBUTING.md](CONTRIBUTING.md). If you are a traveller and something was confusing on the ground, open an issue using the template, or use the in-app form.

## License

MIT — see [LICENSE](LICENSE).
