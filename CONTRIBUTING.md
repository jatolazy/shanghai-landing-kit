# Contributing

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
