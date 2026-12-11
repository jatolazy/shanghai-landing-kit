(function () {
  "use strict";

  var TABS = ["home", "ride", "pay", "practice", "help"];

  /* ---------------------------------------------------------------
     Icon set — 24x24 grid, 1.7 stroke, round caps, even optical weight.
     Drawn as a family, not collected from different sources.
     --------------------------------------------------------------- */
  var ICON = {
    home: '<path d="M4 10.8 12 4.2l8 6.6V19a1.6 1.6 0 0 1-1.6 1.6h-3.4v-5.6H9v5.6H5.6A1.6 1.6 0 0 1 4 19z"/>',
    ride: '<rect x="6.2" y="3.6" width="11.6" height="11.8" rx="3.2"/><path d="M6.2 10.3h11.6"/><path d="M9.4 6.6h5.2"/><path d="M8.8 20.4 10 15.4M15.2 20.4 14 15.4"/>',
    pay: '<rect x="2.8" y="6.6" width="13" height="10.8" rx="2.4"/><path d="M2.8 10.5h13"/><path d="M5.6 14.4h3"/><path d="M18.8 9.6a4.8 4.8 0 0 1 0 4.8"/><path d="M21.2 8a7.6 7.6 0 0 1 0 8"/>',
    practice: '<path d="M20.2 12a8.2 8.2 0 1 1-2.7-6"/><path d="M20.8 3.4v4.4h-4.4"/>',
    help: '<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="3.4"/><path d="M6 6l3.7 3.7M18 6l-3.7 3.7M18 18l-3.7-3.7M6 18l3.7-3.7"/>'
  };

  var SM = {
    metro: '<rect x="6.5" y="4" width="11" height="11.4" rx="3"/><path d="M6.5 10h11"/><path d="M9.3 19.6 10.3 15.4M14.7 19.6 13.7 15.4"/>',
    maglev: '<path d="M3.2 13.8h10.4a5.2 5.2 0 0 0 5.2-5.2V7.6H8.4a5.2 5.2 0 0 0-5.2 5.2z"/><path d="M3.2 17.8h16.6"/><path d="M8.6 10.4h3.8"/>',
    link: '<rect x="3.2" y="6.4" width="5" height="11.2" rx="1.4"/><rect x="15.8" y="6.4" width="5" height="11.2" rx="1.4"/><path d="M8.2 12h7.6" stroke-dasharray="2.4 2.4"/>',
    taxi: '<path d="M3.6 16.8h16.8"/><path d="M5.6 16.8v-4.2l2.2-4.4h8.4l2.2 4.4v4.2"/><circle cx="8.4" cy="18.6" r="1.6"/><circle cx="15.6" cy="18.6" r="1.6"/><path d="M10.4 8.2V6.6h3.2v1.6"/>',
    card: '<rect x="2.8" y="6.6" width="13" height="10.8" rx="2.4"/><path d="M2.8 10.5h13"/><path d="M5.6 14.4h3"/><path d="M18.8 9.6a4.8 4.8 0 0 1 0 4.8"/><path d="M21.2 8a7.6 7.6 0 0 1 0 8"/>',
    qr: '<rect x="3.4" y="3.4" width="7" height="7" rx="1.6"/><rect x="13.6" y="3.4" width="7" height="7" rx="1.6"/><rect x="3.4" y="13.6" width="7" height="7" rx="1.6"/><path d="M13.6 13.6h3v3h-3zM19 19h1.6v1.6H19z"/>',
    chat: '<path d="M4.4 6.4a2 2 0 0 1 2-2h11.2a2 2 0 0 1 2 2v7.6a2 2 0 0 1-2 2H9.6L5 20.2v-4.2a2 2 0 0 1-.6-1.4z"/><path d="M8.6 8.6h6.8M8.6 12h4.4"/>',
    belt: '<path d="M2.4 14.6h19.2"/><circle cx="6.2" cy="17.8" r="1.5"/><circle cx="17.8" cy="17.8" r="1.5"/><rect x="8.2" y="6.6" width="6" height="7.8" rx="1.2"/><path d="M8.2 10.5h6"/><path d="M16.6 8.8h4.6v5.4"/>',
    exit: '<path d="M14.6 4.6H7.4A1.8 1.8 0 0 0 5.6 6.4v11.2a1.8 1.8 0 0 0 1.8 1.8h7.2"/><path d="M13.4 12h7.6"/><path d="M18.4 9.2 21.2 12l-2.8 2.8"/>'
  };

  /* 48x48 pictograms for the "point at it" card */
  var BIG = {
    window: '<path d="M6 22h36"/><path d="M6 22V11a3 3 0 0 1 3-3h30a3 3 0 0 1 3 3v11"/><circle cx="24" cy="28" r="4.4"/><path d="M14.8 41c1.4-4.4 4.9-6.6 9.2-6.6s7.8 2.2 9.2 6.6"/>',
    machine: '<rect x="13" y="6" width="22" height="36" rx="3.4"/><rect x="18" y="11" width="12" height="8" rx="1.4"/><path d="M18 25h12"/><path d="M18 31h6"/><circle cx="29.5" cy="33.5" r="2.2"/>',
    gate: '<path d="M11 8v32M29 8v32"/><path d="M29 24h9"/><path d="M34 19.6 39 24l-5 4.4"/>',
    topup: '<rect x="5" y="14" width="25" height="19" rx="3.2"/><path d="M5 20.5h25"/><circle cx="35" cy="33" r="8.5"/><path d="M35 29.4v7.2M31.4 33h7.2"/>'
  };

  /* 24x24 pictograms for the point-at-the-screen grid (F-2). Same family as
     ICON/SM: 1.7 stroke, round caps. */
  var PBICON = {
    gate: '<path d="M5 4v16M19 4v16"/><path d="M19 12h5"/><path d="M21.5 9.5 24 12l-2.5 2.5"/>',
    card: '<rect x="2.5" y="6" width="19" height="12" rx="2.4"/><path d="M2.5 10h19"/><path d="M6 14.5h4"/>',
    machine: '<rect x="6" y="3" width="12" height="18" rx="2.4"/><rect x="9" y="6" width="6" height="4" rx="1"/><path d="M9 14h6M9 17h3"/>',
    exit: '<path d="M13 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5H13"/><path d="M11 12h9"/><path d="M17 9l3 3-3 3"/>',
    topup: '<rect x="2.5" y="6" width="13" height="9" rx="2"/><path d="M2.5 9h13"/><circle cx="18" cy="16.5" r="4.6"/><path d="M18 14v5M15.5 16.5h5"/>',
    metro: '<rect x="6.5" y="4" width="11" height="11.4" rx="3"/><path d="M6.5 10h11"/><path d="M9.3 19.6 10.3 15.4M14.7 19.6 13.7 15.4"/>',
    window: '<path d="M5 20V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v12"/><circle cx="12" cy="13" r="2.4"/><path d="M4 20h16"/>'
  };

  var AIRPORTS = [
    { id: "pvg", name: "Pudong T1/T2" },
    { id: "sha", name: "Hongqiao T1/T2" }
  ];

  /* Destinations. Proper nouns, so they live here rather than in i18n: the
     Chinese is what a driver reads and what the ticket machine shows, the
     Latin name is the fallback for everyone else. `km` drives the fare table,
     `walk` is extra walking after the station. */
  var PLACES = [
    { id: "psq", zh: "\u4eba\u6c11\u5e7f\u573a", en: "People's Square", st: "\u4eba\u6c11\u5e7f\u573a", lines: "1 \u00b7 2 \u00b7 8", km: { pvg: 38, sha: 14 }, walk: 0 },
    { id: "njr", zh: "\u5357\u4eac\u4e1c\u8def", en: "East Nanjing Road", st: "\u5357\u4eac\u4e1c\u8def", lines: "2 \u00b7 10", km: { pvg: 39, sha: 16 }, walk: 0 },
    { id: "bund", zh: "\u5916\u6ee9", en: "The Bund", st: "\u5357\u4eac\u4e1c\u8def", lines: "2 \u00b7 10", km: { pvg: 39, sha: 16 }, walk: 8 },
    { id: "ljz", zh: "\u9646\u5bb6\u5634", en: "Lujiazui", st: "\u9646\u5bb6\u5634", lines: "2", km: { pvg: 33, sha: 20 }, walk: 0 },
    { id: "yuyuan", zh: "\u8c6b\u56ed", en: "Yu Garden", st: "\u8c6b\u56ed", lines: "10 \u00b7 14", km: { pvg: 37, sha: 17 }, walk: 4, via: { zh: "南京东路", en: "East Nanjing Road", ln: "10" } },
    { id: "xtd", zh: "\u65b0\u5929\u5730", en: "Xintiandi", st: "\u65b0\u5929\u5730", lines: "10 \u00b7 13", km: { pvg: 40, sha: 15 }, walk: 0, via: { zh: "南京东路", en: "East Nanjing Road", ln: "10" } },
    { id: "jat", zh: "\u9759\u5b89\u5bfa", en: "Jing'an Temple", st: "\u9759\u5b89\u5bfa", lines: "2 \u00b7 7 \u00b7 14", km: { pvg: 45, sha: 10 }, walk: 0 },
    { id: "xjh", zh: "\u5f90\u5bb6\u6c47", en: "Xujiahui", st: "\u5f90\u5bb6\u6c47", lines: "1 \u00b7 9 \u00b7 11", km: { pvg: 48, sha: 10 }, walk: 0, via: { zh: "人民广场", en: "People's Square", ln: "1" } },
    { id: "dsn", zh: "\u8fea\u58eb\u5c3c", en: "Disney Resort", st: "\u8fea\u58eb\u5c3c", lines: "11", km: { pvg: 30, sha: 32 }, walk: 0, via: { zh: "江苏路", en: "Jiangsu Road", ln: "11" } },
    { id: "hqr", zh: "\u8679\u6865\u706b\u8f66\u7ad9", en: "Hongqiao Railway Station", st: "\u8679\u6865\u706b\u8f66\u7ad9", lines: "2 \u00b7 10 \u00b7 17", km: { pvg: 58, sha: 2 }, walk: 0 },
    { id: "shr", zh: "\u4e0a\u6d77\u706b\u8f66\u7ad9", en: "Shanghai Railway Station", st: "\u4e0a\u6d77\u706b\u8f66\u7ad9", lines: "1 \u00b7 3 \u00b7 4", km: { pvg: 50, sha: 14 }, walk: 0, via: { zh: "人民广场", en: "People's Square", ln: "1" } },
    { id: "zjh", zh: "\u5f20\u6c5f\u9ad8\u79d1", en: "Zhangjiang", st: "\u5f20\u6c5f\u9ad8\u79d1", lines: "2", km: { pvg: 25, sha: 30 }, walk: 0 }
  ];

  /* Service windows in minutes after midnight (Shanghai time).
     Source: Shanghai Metro station pages, Shanghai Airport maglev page,
     Airport Link Line launch notice — see the Sources block on the Ride tab.
     These move. The banner exists so the app never offers a train that
     stopped running an hour ago. */
  /* Service windows now live in facts.js (single source of truth shared with
     the SEO build and the unit tests). Fallback keeps a forked copy working if
     facts.js was not loaded. */
  var F = window.FACTS || null;
  var SVC = F ? F.svc : {
    pvg: { metro: [360, 1350], maglev: [422, 1302], link: [360, 1320], night: [1380, 330] },
    sha: { metro: [326, 1438], link: [345, 1320] }
  };

  function shMinutes() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var h = 0, m = 0;
      parts.forEach(function (p) {
        if (p.type === "hour") h = parseInt(p.value, 10) % 24;
        if (p.type === "minute") m = parseInt(p.value, 10);
      });
      return h * 60 + m;
    } catch (e) {
      var d = new Date();
      return d.getHours() * 60 + d.getMinutes();
    }
  }
  function routeFor(apt, p) {
    return p && F && F.route ? F.route(apt, p.id) : null;
  }
  function taxiEst(apt, km) {
    if (F && F.taxiEstimate) return F.taxiEstimate(apt, km);
    if (apt === "sha") return { min: 8 + Math.round(km * 1.1), low: Math.max(16, Math.round(14 + (km - 3) * 2.6)), high: Math.max(24, Math.round(20 + (km - 3) * 3.6)) };
    return { min: 12 + Math.round(km * 1.1), low: Math.round(60 + km * 2.5), high: Math.round(80 + km * 3.5) };
  }

  /* Pure helpers delegate to facts.js so the app, the static pages and the
     unit tests all execute the same implementation. Local fallbacks keep the
     file runnable in isolation (e.g. a fork that skipped the script tag). */
  function hhmm(mins) {
    if (F && F.hhmm) return F.hhmm(mins);
    var m = ((mins % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), r = m % 60;
    return (h < 10 ? "0" : "") + h + ":" + (r < 10 ? "0" : "") + r;
  }
  /* open | closing (under 45 min left) | shut. Handles windows past midnight. */
  function svcState(w, now) {
    if (F && F.svcState) return F.svcState(w, now);
    if (!w) return "shut";
    var a = w[0], b = w[1], t = now;
    var crosses = b <= a;
    var inside = crosses ? (t >= a || t <= b) : (t >= a && t <= b);
    if (!inside) return "shut";
    var left = crosses ? (t >= a ? b + 1440 - t : b - t) : (b - t);
    return left <= 45 ? "closing" : "open";
  }

  /* DELIBERATE DESIGN RULE — do not "fix" by localizing these option labels.
     The o[] first field is the literal text printed on a real Shanghai ticket
     machine screen; the visitor must learn to recognize it. Only the helper
     subtitles (sim.h*) and the surrounding questions are translated. This is
     the product's differentiator, not a missed translation. See README. */
  var SIM = [
    { q: "sim.s1", h: "sim.s1h", o: [["English", "", 1], ["\u65e5\u672c\u8a9e", "", 1], ["\ud55c\uad6d\uc5b4", "", 1], ["\u4e2d\u6587", "", 1]] },
    { q: "sim.s2", h: "sim.s2h", o: [["Metro Line 2", "sim.h1", 1], ["Metro Line 10", "sim.h1", 0]] },
    { q: "sim.s3", h: "sim.s3h", o: [["People's Square", "\u4eba\u6c11\u5e7f\u573a", 1], ["East Nanjing Road", "sim.h4", 0], ["Lujiazui", "sim.h5", 0], ["Hongqiao Railway", "sim.h6", 0]] },
    { q: "sim.s4", h: "sim.s4h", o: [["1 ticket", "", 1], ["2 tickets", "sim.h7", 1]] },
    { q: "sim.s5", h: "sim.s5h", o: [["Cash", "sim.h8", 1], ["Scan QR code", "sim.h9", 1], ["Tap my bank card", "sim.h10", 0]] }
  ];
  var SIMFB = { 1: "sim.fb1", 2: "sim.fb2", 4: "sim.fb4" };

  var FS = ["md", "lg", "xl"];
  /* Single source of truth for the supported UI languages. Anything read from a
     query string or localStorage is validated against this, never substring-matched. */
  var LANGS = ["en", "ja", "ko", "zh"];

  var state = {
    lang: "en",
    tab: "home",
    fs: "md",
    done: {},
    airport: "pvg",
    dest: "psq",
    addr: "",
    addrDraft: "",
    mode: "",
    installX: false,
    openTrap: {},
    online: false,
    sim: { i: 0, fb: "", done: false },
    gate: false,
    fb: { cat: "bug", msg: "", contact: "", busy: false }
  };

  function place() {
    if (state.addr) return null;
    return PLACES.filter(function (p) { return p.id === state.dest; })[0] || PLACES[0];
  }
  /* PRD listed "add to home screen" as P0: a traveller who installs it once
     has it in the arrivals hall with no signal. */
  function showInstall() {
    if (state.installX) return false;
    try {
      if (localStorage.getItem("slk_installx")) return false;
      var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone;
      if (standalone) return false;
      return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || "");
    } catch (e) { return false; }
  }
  function saveDone() {
    try { localStorage.setItem("slk_done", JSON.stringify(state.done)); } catch (e) {}
  }

  function t(k, vars) {
    var e = window.I18N[k];
    var s;
    if (!e) return k;
    /* Chinese is an overlay (js/i18n.zh.js) rather than a fourth column so the
       three visitor languages stay reviewable; a key missing there falls back
       to English, never to an empty label. */
    if (state.lang === "zh" && window.I18N_ZH && window.I18N_ZH[k]) s = window.I18N_ZH[k];
    else s = e[state.lang] || e.en;
    /* Five placeholders, spelled out instead of a regex: a translation must
       never be able to smuggle in a replacement pattern. {a} first line,
       {st}/{ln} first interchange, {st2}/{ln2} second interchange. */
    if (vars) {
      if (vars.a) s = s.replace("{a}", vars.a);
      s = s.replace("{st}", vars.st).replace("{ln}", vars.ln);
      if (vars.st2) s = s.replace("{st2}", vars.st2).replace("{ln2}", vars.ln2);
    }
    return s;
  }
  function esc(s) {
    /* Single quotes are escaped too: today every attribute uses double quotes,
       but one future single-quoted attribute would otherwise open an injection. */
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Only http(s) may reach an href. Stops javascript:/data: if a URL ever
     becomes configurable instead of hard-coded. */
  function safeUrl(u) {
    var s = String(u || "").trim();
    return /^https?:\/\//i.test(s) ? s : "#";
  }
  /* maxlength is a UI courtesy, not a guarantee — a script can skip the field
     entirely, so everything outgoing is clamped here as well. */
  function clamp(v, max) {
    var s = String(v == null ? "" : v);
    return s.length > max ? s.slice(0, max) : s;
  }
  function fare(km) {
    if (F && F.fare) return F.fare(km);
    var e = [[4, 3], [8, 4], [12, 5], [16, 6], [23, 7], [30, 8], [40, 9], [50, 10]];
    for (var i = 0; i < e.length; i++) if (km <= e[i][0]) return e[i][1];
    return 10 + Math.ceil((km - 50) / 15);
  }
  function trust() {
    return '<p class="foot">' + esc(t("trust.a")) + "<br>" + esc(t("trust.b")) + "</p>";
  }
  function facts() {
    /* "Something wrong on this page?" belongs where the reader notices the
       error, not only at the bottom of Help. Opens feedback pre-filed as a
       fact correction tagged with the source screen. */
    return '<p class="foot">' + esc(t("home.facts")) + " \u00b7 " +
      '<button class="linkbtn" data-act="report" data-v="' + esc(state.tab) + '">' + esc(t("fb.report")) + "</button> \u00b7 " +
      '<button class="linkbtn" data-act="changelog">' + esc(t("log.open")) + "</button></p>" + trust();
  }
  /* small inline note: pictogram + heading + one sentence */
  function tip(icon, tk, bk) {
    return '<div class="card flat tip"><span class="ti">' + svg(SM[icon], "100%", 1.5) + "</span>" +
      '<div class="tb"><p class="card-t">' + esc(t(tk)) + '</p><p class="card-s">' + esc(t(bk)) + "</p></div></div>";
  }
  /* numbered, non-interactive row for a checklist of fixes */
  function fixRow(n, tk, sk) {
    return '<div class="fix"><span class="num">' + n + '</span><span><span class="t">' + esc(t(tk)) +
      '</span><span class="s">' + esc(t(sk)) + "</span></span></div>";
  }

  function svg(d, size, sw) {
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.7) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  }

  /* ---------------------------------------------------------------
     Picture walkthroughs. Replacing video links: YouTube is blocked in
     China, and these render from the cached bundle with no network.
     Coordinate space per screen: 124 x 210.
     --------------------------------------------------------------- */
  var HLR = "#D92D20";

  function bx(x, y, w, h, r, f) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (r == null ? 2.5 : r) + '" fill="' + (f || "#D9DEE6") + '"/>';
  }
  function ring(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="5" fill="none" stroke="' + HLR + '" stroke-width="2.4"/>';
  }
  function finder(x, y, u) {
    return '<rect x="' + x + '" y="' + y + '" width="' + (2 * u) + '" height="' + (2 * u) + '" rx="1" fill="#12161F"/>' +
      '<rect x="' + (x + 0.55 * u) + '" y="' + (y + 0.55 * u) + '" width="' + (0.9 * u) + '" height="' + (0.9 * u) + '" fill="#fff"/>' +
      '<rect x="' + (x + 0.9 * u) + '" y="' + (y + 0.9 * u) + '" width="' + (0.2 * u) + '" height="' + (0.2 * u) + '" fill="#12161F"/>';
  }
  function qrArt(x, y, s) {
    var u = s / 7;
    return bx(x, y, s, s, 2, "#fff") + finder(x + 0.4 * u, y + 0.4 * u, u) +
      finder(x + 4.4 * u, y + 0.4 * u, u) + finder(x + 0.4 * u, y + 4.4 * u, u) +
      bx(x + 4.4 * u, y + 4.4 * u, u * 0.8, u * 0.8, 0.4) +
      bx(x + 5.6 * u, y + 5.4 * u, u * 0.8, u * 0.8, 0.4) +
      bx(x + 4.4 * u, y + 5.8 * u, u * 0.7, u * 0.7, 0.4);
  }

  function panel(inner, n, cap) {
    return '<figure class="pf"><div class="pf-frame">' +
      '<svg viewBox="0 0 124 210" role="img" aria-label="' + esc(cap) + '">' +
      '<rect x="1.6" y="1.6" width="120.8" height="206.8" rx="14" fill="#fff" stroke="#AEB6C4" stroke-width="1.6"/>' +
      '<path d="M1.6 18h120.8" stroke="#E4E8EE" stroke-width="1.2"/>' +
      bx(8, 7, 10, 4, 2, "#C9D0DA") +
      bx(96, 7, 18, 4, 2, "#C9D0DA") +
      inner + "</svg>" +
      '<span class="pf-n">' + n + "</span></div>" +
      "<figcaption>" + esc(cap) + "</figcaption></figure>";
  }
  function figure(p, panels, cls) {
    return '<div class="figblock"><p class="figtitle">' + esc(t(p + "T")) +
      '</p><p class="figsub">' + esc(t(p + "S")) + "</p>" +
      '<div class="figrow' + (cls ? " " + cls : "") + '" tabindex="0">' + panels.join("") + "</div></div>";
  }

  function figAlipay() {
    var p1 = bx(10, 26, 104, 9, 4.5, "#EDF0F5") +
      bx(12, 42, 44, 30, 5, "#F2F4F8") + bx(20, 50, 10, 10, 3, "#C3CAD6") + bx(23, 64, 22, 3.5, 1.8, "#C3CAD6") +
      bx(66, 42, 44, 30, 5, "#F2F4F8") + bx(74, 50, 10, 10, 3, "#C3CAD6") + bx(77, 64, 22, 3.5, 1.8, "#C3CAD6") +
      bx(12, 78, 44, 30, 5, "#F2F4F8") + bx(20, 86, 10, 10, 3, "#C3CAD6") + bx(23, 100, 22, 3.5, 1.8, "#C3CAD6") +
      bx(66, 78, 44, 30, 5, "#F2F4F8") + bx(74, 86, 10, 10, 3, "#C3CAD6") + bx(77, 100, 22, 3.5, 1.8, "#C3CAD6") +
      ring(8, 38, 52, 38) + bx(12, 120, 104, 24, 5, "#DDE3EC") + bx(12, 154, 104, 24, 5, "#DDE3EC");

    var p2 = bx(12, 28, 52, 5, 2.5, "#C9D0DA") +
      bx(12, 44, 104, 18, 5, "#F2F4F8") + bx(22, 50, 44, 5, 2.5, "#C9D0DA") +
      bx(12, 68, 104, 18, 5, "#F2F4F8") + bx(22, 74, 56, 5, 2.5, "#C9D0DA") +
      bx(12, 92, 104, 20, 5, "#EDF2FF") +
      '<path d="M22 102h9M26.5 97.5v9" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>' +
      bx(40, 100, 44, 5, 2.5, "#93A8E8") + ring(8, 88, 112, 28);

    var p3 = bx(24, 42, 76, 46, 4, "#F2F4F8") +
      '<rect x="24" y="42" width="76" height="46" rx="4" fill="none" stroke="#C3CAD6" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      bx(42, 52, 40, 26, 2.5, "#C9D0DA") + bx(46, 56, 10, 8, 1.5, "#8C97A8") +
      bx(24, 98, 76, 5, 2.5, "#C9D0DA") + bx(24, 108, 52, 5, 2.5, "#C9D0DA") +
      bx(24, 126, 76, 18, 5, "#1D4ED8") + ring(20, 38, 84, 54);

    var p4 = qrArt(20, 40, 84) + ring(16, 36, 92, 92) + bx(24, 146, 76, 5, 2.5, "#C9D0DA") + bx(34, 158, 56, 5, 2.5, "#C9D0DA");

    return figure("fig.a", [
      panel(p1, 1, t("fig.a1")), panel(p2, 2, t("fig.a2")),
      panel(p3, 3, t("fig.a3")), panel(p4, 4, t("fig.a4"))
    ], "grid2");
  }

  function figWechat() {
    var p1 = bx(10, 26, 104, 10, 5, "#EDF0F5") + bx(18, 28.5, 52, 5, 2.5, "#B8C0CC") +
      bx(12, 46, 104, 80, 6, "#F2F4F8") +
      bx(20, 54, 88, 20, 5, "#fff") + bx(28, 61, 40, 5, 2.5, "#C9D0DA") +
      bx(20, 80, 88, 20, 5, "#fff") + bx(28, 87, 52, 5, 2.5, "#C9D0DA") +
      bx(20, 106, 88, 20, 5, "#EDF2FF") + bx(28, 113, 44, 5, 2.5, "#93A8E8") +
      ring(16, 102, 96, 28) + bx(12, 138, 104, 22, 5, "#DDE3EC");

    var p2 = bx(12, 28, 56, 5, 2.5, "#C9D0DA") +
      bx(12, 46, 104, 20, 5, "#F2F4F8") + bx(22, 53, 48, 5, 2.5, "#C9D0DA") +
      bx(12, 72, 104, 22, 5, "#EDF2FF") +
      '<path d="M24 83h9M28.5 78.5v9" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>' +
      bx(42, 80.5, 46, 5, 2.5, "#93A8E8") + ring(8, 68, 112, 30) +
      bx(12, 104, 104, 18, 5, "#F2F4F8") + bx(22, 110, 40, 5, 2.5, "#C9D0DA");

    var p3 = qrArt(20, 38, 84) + ring(16, 34, 92, 92) +
      bx(28, 144, 68, 6, 3, "#C9D0DA") + bx(24, 158, 76, 16, 5, "#12622F");

    return figure("fig.w", [
      panel(p1, 1, t("fig.w1")), panel(p2, 2, t("fig.w2")), panel(p3, 3, t("fig.w3"))
    ]);
  }

  function figQr() {
    var p1 = bx(10, 24, 104, 118, 6, "#F2F4F8") +
      bx(18, 32, 88, 7, 3, "#C9D0DA") +
      bx(18, 48, 88, 20, 4, "#EDF2FF") + bx(26, 55, 46, 6, 3, "#93A8E8") +
      bx(18, 74, 88, 20, 4, "#fff") + bx(26, 81, 56, 6, 3, "#C9D0DA") +
      bx(18, 100, 88, 20, 4, "#fff") + bx(26, 107, 40, 6, 3, "#C9D0DA") +
      ring(14, 44, 96, 28) + bx(74, 128, 40, 8, 2, "#12161F", 2);

    var p2 = bx(10, 24, 104, 118, 6, "#F2F4F8") +
      bx(18, 96, 88, 40, 5, "#fff") + bx(18, 96, 88, 40, 5, "none") +
      '<rect x="18" y="96" width="88" height="40" rx="5" fill="none" stroke="#C3CAD6" stroke-width="1.6"/>' +
      '<rect x="26" y="104" width="72" height="24" rx="2" fill="#fff" stroke="#12161F" stroke-width="1.2"/>' +
      bx(32, 110, 10, 12, 1, "#12161F") + bx(46, 112, 22, 3, 1.5, "#8C97A8") + bx(46, 118, 16, 3, 1.5, "#8C97A8") +
      ring(14, 92, 96, 48) + bx(30, 148, 64, 22, 4, "#12161F", 3);

    var p3 = bx(24, 22, 76, 54, 6, "#F2F4F8") + bx(46, 34, 32, 30, 3, "#12161F", 2) +
      bx(52, 40, 20, 6, 2, "#C9D0DA") +
      bx(28, 84, 68, 40, 5, "#fff") +
      '<rect x="28" y="84" width="68" height="40" rx="5" fill="none" stroke="#C3CAD6" stroke-width="1.6"/>' +
      '<g transform="rotate(-8 62 104)"><rect x="40" y="92" width="44" height="24" rx="2" fill="#fff" stroke="#12161F" stroke-width="1.3"/>' +
      bx(46, 97, 12, 14, 1, "#12161F") + bx(62, 99, 16, 3, 1.5, "#8C97A8") + bx(62, 105, 12, 3, 1.5, "#8C97A8") + "</g>" +
      ring(34, 88, 60, 34) + bx(46, 136, 32, 4, 2, "#C9D0DA");

    return figure("fig.q", [
      panel(p1, 1, t("fig.q1")), panel(p2, 2, t("fig.q2")), panel(p3, 3, t("fig.q3"))
    ]);
  }

  function figMachine() {
    var s = '<svg class="cal" viewBox="0 0 320 214" role="img" aria-label="' + esc(t("fig.mT")) + '">' +
      '<rect x="80" y="8" width="160" height="198" rx="10" fill="#F2F4F8" stroke="#AEB6C4" stroke-width="1.6"/>' +
      '<rect x="94" y="24" width="132" height="78" rx="5" fill="#fff" stroke="#AEB6C4" stroke-width="1.4"/>' +
      bx(102, 34, 56, 5, 2.5, "#C3CAD6") + bx(102, 46, 96, 5, 2.5, "#D9DEE6") + bx(102, 58, 84, 5, 2.5, "#D9DEE6") +
      bx(102, 74, 48, 16, 4, "#1D4ED8") +
      '<rect x="94" y="118" width="58" height="8" rx="3" fill="#3A424E"/>' +
      '<rect x="166" y="114" width="20" height="30" rx="3" fill="#3A424E"/>' +
      '<rect x="94" y="156" width="76" height="26" rx="4" fill="#fff" stroke="#AEB6C4" stroke-width="1.4"/>' +
      '<rect x="96" y="150" width="72" height="7" rx="3" fill="#3A424E"/>' +
      '<rect x="101" y="167" width="62" height="6" rx="2" fill="#C3CAD6"/>' +
      '<rect x="80" y="196" width="160" height="10" rx="3" fill="#DDE1E8"/>' +
      badge(222, 30, 1) + badge(86, 168, 2) + badge(86, 122, 3) + badge(196, 122, 4) +
      "</svg>";
    var legend = [1, 2, 3, 4].map(function (n) {
      return '<li><span class="ln">' + n + "</span><span>" + esc(t("fig.m" + n)) + "</span></li>";
    }).join("");
    return '<div class="figblock"><p class="figtitle">' + esc(t("fig.mT")) +
      '</p><p class="figsub">' + esc(t("fig.mS")) + "</p>" +
      '<div class="fig">' + s + '</div><ul class="legend">' + legend + "</ul></div>";
  }
  function badge(x, y, n) {
    return '<g><circle cx="' + x + '" cy="' + y + '" r="9" fill="' + HLR + '" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + x + '" y="' + (y + 3.4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">' + n + "</text></g>";
  }

  /* --------------------------------------------------------------- */

  function renderHome() {
    var steps = [
      { k: "home.s1", s: "home.s1s", how: true },
      { k: "home.s2", s: "home.s2s", go: "pay" },
      { k: "home.s3", s: "home.s3s", go: "ride" }
    ];
    var n = 0;
    steps.forEach(function (s, i) { if (state.done["s" + i]) n++; });

    var h = '<p class="kicker">' + esc(t("home.kicker")) + "</p>" +
      "<h1>" + esc(t("home.title")) + "</h1>" +
      '<p class="sub">' + esc(t("home.sub")) + "</p>" +
      '<p class="prog"><span class="prog-n">' + n + "</span> " + esc(t("home.of3")) + "</p>";

    h += '<div class="checklist">';
    steps.forEach(function (s, i) {
      var on = !!state.done["s" + i];
      h += '<div class="checkrow' + (on ? " on" : "") + '">' +
        '<button class="check" data-act="tick" data-v="s' + i + '" aria-pressed="' + on +
        '" aria-label="' + esc(t("home.tick") + " · " + t(s.k)) + '">' +
        '<span class="num">' + (on ? "&#10003;" : i + 1) + "</span>" +
        '<span><span class="t">' + esc(t(s.k)) + '</span><span class="s">' + esc(t(s.s)) + "</span></span>" +
        "</button>";
      if (s.go) {
        h += '<button class="go" data-act="goto" data-v="' + s.go + '" aria-label="' + esc(t("home.open")) + '">&#8250;</button>';
      } else {
        h += '<button class="go" data-act="how" aria-expanded="' + (!!state.online) +
          '" aria-label="' + esc(t("home.how")) + '">' + (state.online ? "\u2212" : "+") + "</button>";
      }
      h += "</div>";
      if (s.how && state.online) {
        /* F-1: "get online" is the very first thing that must work on landing,
           so it opens into three titled blocks (Wi-Fi / eSIM / SIM) with the
           one caveat that matters, not three terse lines. */
        h += '<div class="netblock">' +
          '<div class="netitem"><p class="netT">' + esc(t("net.wifiT")) + '</p><p class="netB">' + esc(t("net.wifiB")) + "</p></div>" +
          '<div class="netitem"><p class="netT">' + esc(t("net.esimT")) + '</p><p class="netB">' + esc(t("net.esimB")) + "</p></div>" +
          '<div class="netitem"><p class="netT">' + esc(t("net.simT")) + '</p><p class="netB">' + esc(t("net.simB")) + "</p></div>" +
          '<p class="hint">' + esc(t("net.stepT")) + "</p></div>";
      }
    });
    h += "</div>";

    if (n === 3) h += '<div class="band ok" style="margin-top:.9rem">' + esc(t("home.allDone")) + "</div>";

    if (showInstall()) {
      h += '<div class="card flat"><p class="card-t">' + esc(t("home.installT")) + "</p>" +
        '<p class="card-s">' + esc(t("home.installB")) + "</p>" +
        '<button class="btn sm" style="margin-top:.6rem" data-act="installx">' + esc(t("home.installX")) + "</button></div>";
    }
    h += '<div class="card brand"><p class="card-t">' + esc(t("home.pt")) + "</p>" +
      '<p class="card-s">' + esc(t("home.ps")) + "</p>" +
      '<button class="btn primary block" style="margin-top:.7rem" data-act="goto" data-v="practice">' + esc(t("home.pb")) + "</button></div>";
    return h + facts();
  }

  /* ---------- ride: destination card ---------- */

  function chips() {
    return '<div class="chips" role="group">' + PLACES.map(function (p) {
      var on = !state.addr && state.dest === p.id;
      return '<button class="chip' + (on ? " on" : "") + '" data-act="dest" data-v="' + p.id + '" aria-pressed="' + on + '">' +
        '<span class="cz">' + esc(p.zh) + '</span><span class="ce">' + esc(t("pl." + p.id)) + "</span></button>";
    }).join("") + "</div>";
  }

  function destBlock() {
    var p = place();
    var h = '<div class="dcard">';
    if (p) {
      h += '<p class="dzh">' + esc(p.zh) + "</p>" +
        '<p class="den">' + esc(t("pl." + p.id)) + "</p>" +
        '<p class="dmeta">' + esc(t("ride.station")) + " \u00b7 " + esc(p.st) +
        " \u00b7 " + esc(t("ride.line")) + " " + esc(p.lines) +
        (p.walk ? " \u00b7 " + esc(t("ride.walkTo")) + " " + p.walk + " " + esc(t("ride.min")) : "") + "</p>";
    } else {
      h += '<p class="dzh">' + esc(state.addr) + "</p>" +
        '<p class="den">' + esc(t("help.p6")) + "</p>";
    }
    h += '<button class="btn primary block" style="margin-top:.7rem" data-act="sheet" data-v="dest">' +
      esc(t("ride.show")) + "</button></div>";
    /* F-3 last leg: copy the Chinese address, or jump into Amap. No per-station
       exit letters here — those must be verified station by station, and a
       guessed letter sends people to the wrong side of a six-lane road. */
    var zh = p ? p.zh : state.addr;
    if (zh) {
      var amap = "https://uri.amap.com/search?keyword=" + encodeURIComponent(zh);
      h += '<div class="lastleg"><button class="btn sm" data-act="copyaddr" data-v="' + esc(zh) + '">' +
        esc(t("ride.copyAddr")) + '</button>' +
        '<a class="btn sm" href="' + esc(safeUrl(amap)) + '" target="_blank" rel="noopener">' + esc(t("ride.amap")) + "</a></div>" +
        '<p class="hint">' + esc(t("ride.amapNote")) + "</p>";
    }
    return h;
  }

  /* ---------- ride: options with real service hours ---------- */

  function modeOf(o) {
    return o.k === "ride.maglev" ? "maglev" : o.k === "ride.link" ? "link" : o.k === "ride.taxi" ? "taxi" : "metro";
  }

  function rideOptions(now) {
    var p = place();
    var apt = state.airport;
    var r = p ? routeFor(apt, p) : null;
    var km = r ? r.km : (p ? p.km[apt] : 0);
    var f = fare(km);
    var S = SVC[apt];
    var list = [];
    /* Every (airport, destination) pair has its own route facts now. The old
       single via field made Hongqiao travellers ride Line 2 into town and
       back to reach Yu Garden and Xintiandi, which Line 10 reaches directly. */
    var via = r && r.via, via2 = r && r.via2;
    var vars = null;
    if (via) {
      vars = { a: r.first, st: state.lang === "en" ? via.en : via.zh, ln: via.ln };
      if (via2) {
        vars.st2 = state.lang === "en" ? via2.en : via2.zh;
        vars.ln2 = via2.ln;
      }
    }
    var direct10 = !!(r && r.first === "10" && !via);
    list.push({
      k: via ? "ride.metro" : direct10 ? "ride.line10" : "ride.line2",
      ic: "metro",
      time: r ? r.min : 60,
      price: p ? "\u00a5" + f : "\u00a53\u20139",
      meta: via ? (via2 ? "ride.via2" : "ride.via") : direct10 ? "ride.m10" : "ride.m2",
      metaVars: vars, bag: "bag.metro", note: "",
      st: svcState(S.metro, now), last: S.metro[1]
    });

    /* The maglev ends at Longyang Road: it overshoots Zhangjiang and would
       drag a Hongqiao passenger across the whole city. Its time now comes
       from the destination instead of a single 40-minute constant. */
    if (apt === "pvg" && (!r || r.maglev !== false)) {
      var mmin = (r && r.maglevMin) ? r.maglevMin : 40 + (via ? 12 : 0);
      list.push({
        k: "ride.maglev", ic: "maglev", time: mmin,
        price: "\u00a550" + (p ? " + \u00a5" + f : ""),
        meta: via2 ? "ride.mm2" : via ? "ride.mm1" : "ride.mm",
        bag: "bag.maglev", note: "",
        st: svcState(S.maglev, now), last: S.maglev[1]
      });
    }
    /* Airport Link: Hongqiao railway station needs one more stop and a new
       metro ticket at T2; the resort needs a short shuttle. Both are now
       spelled out on the card instead of being quietly omitted. */
    if (r && r.link) {
      list.push({
        k: "ride.link", ic: "link", time: r.link.min, price: r.link.price,
        meta: p && p.id === "dsn" ? (apt === "pvg" ? "ride.mlResort" : "ride.mlSha") : "ride.ml", bag: "bag.link", note: t(r.link.note),
        st: svcState(S.link, now), last: S.link[1]
      });
    }

    var tx = taxiEst(apt, km);
    list.push({
      k: "ride.taxi", ic: "taxi",
      time: tx.min, price: "\u00a5" + tx.low + "\u2013" + tx.high,
      meta: "ride.mt", bag: "bag.taxi", note: "", st: "open", last: 0
    });

    /* Compare modes, never translation keys: a card with an interchange uses
       ride.metro, and used to miss the recommendation highlight entirely. */
    list.forEach(function (o) { o.mode = modeOf(o); });
    var linkOpen = list.some(function (o) { return o.mode === "link" && o.st !== "shut"; });
    var metroOpen = svcState(S.metro, now) !== "shut";
    /* The Airport Link is the point of these two routes: 52 min to Hongqiao
       station and 18 min to the resort beat the metro by a wide margin. */
    var recMode = linkOpen ? "link" : metroOpen ? "metro"
      : list.some(function (o) { return o.mode === "maglev" && o.st !== "shut"; }) ? "maglev" : "taxi";
    list.forEach(function (o) {
      o.mode = modeOf(o);
      o.rec = o.mode === recMode;
    });
    list.sort(function (a, b) {
      if ((a.st === "shut") !== (b.st === "shut")) return a.st === "shut" ? 1 : -1;
      return (b.rec ? 1 : 0) - (a.rec ? 1 : 0);
    });
    return list;
  }

  /* The line you actually board depends on the origin, so neither the service
     row nor the mode button may hard-code Line 2 (Hongqiao T1 sees Line 10). */
  function metroLabel(r) {
    return r && r.first === "10" ? t("ride.line10") : r && r.via ? t("ride.metro") : t("ride.line2");
  }

  function svcRow(name, w, now) {
    var st = svcState(w, now);
    var label = st === "open" ? t("ride.open") : st === "closing" ? t("ride.closing") : t("ride.shut");
    return '<div class="svcrow"><span class="svcn">' + esc(name) + "</span>" +
      '<span class="svcs ' + st + '">' + esc(label) + "</span>" +
      '<span class="svcl mono">' + esc(t("ride.lastT")) + " " + hhmm(w[1]) + "</span></div>";
  }

  function walkSteps(mode) {
    var apt = state.airport;
    if (mode === "maglev") return ["g1", "g2", "g3", "g4"];
    if (mode === "link") return ["l1", "l2", "l3"];
    if (apt === "sha") return ["s1", "s2", "s3"];
    return ["m1", "m2", "m3", "m4", "m5"];
  }

  function taxiBlock() {
    var h = "<h2 style=\"margin-top:1.3rem\">" + esc(t("ride.taxiT")) + "</h2>";
    h += tip("taxi", "ride.taxi1T", "ride.taxi1B");
    h += tip("chat", "ride.taxi2T", "ride.taxi2B");
    h += tip("card", "ride.taxi3T", "ride.taxi3B");
    h += tip("qr", "ride.taxi4T", "ride.taxi4B");
    return h;
  }

  function sourcesBlock() {
    var links = [
      ["https://www.shmetro.com/", "src.metro"],
      ["https://www.shairport.com/pudong/cxf/index.html", "src.maglev"],
      ["https://www.shmetro.com/", "src.link"],
      ["https://global.alipay.com/", "src.alipay"],
      ["https://pay.weixin.qq.com/", "src.wechat"]
    ];
    return '<div class="card flat" style="margin-top:1.1rem"><p class="card-t">' + esc(t("ride.srcT")) + "</p>" +
      '<p class="card-s">' + esc(t("ride.srcS")) + "</p><ul class=\"srcs\">" +
      links.map(function (l) {
        return '<li><a href="' + esc(safeUrl(l[0])) + '" target="_blank" rel="noopener">' + esc(t(l[1])) + " &#8599;</a></li>";
      }).join("") + "</ul></div>" + photoCredits();
  }

  function renderRide() {
    var now = shMinutes();
    var p = place();
    var rt = p ? routeFor(state.airport, p) : null;
    var opts = rideOptions(now);
    var anyRail = opts.some(function (o) { return o.mode !== "taxi" && o.st !== "shut"; });
    var available = opts.filter(function (o) { return o.mode !== "taxi"; }).map(function (o) { return o.mode; });
    var mode = state.mode;
    if (available.indexOf(mode) < 0) {
      var r = opts.filter(function (o) { return o.rec; })[0];
      mode = r && r.mode !== "taxi" ? r.mode : (available[0] || "");
    }

    var h = "<h1>" + esc(t("ride.title")) + "</h1>";
    h += '<p class="lbl">' + esc(t("ride.aptQ")) + '</p><div class="seg">';
    AIRPORTS.forEach(function (a) {
      h += '<button data-act="apt" data-v="' + a.id + '" class="' + (state.airport === a.id ? "on" : "") + '">' + esc(t("apt." + a.id)) + "</button>";
    });
    h += "</div>";

    h += '<p class="lbl">' + esc(t("ride.destQ")) + "</p>" + chips() +
      '<div class="addrrow"><input id="addrIn" type="text" data-field="addr" enterkeyhint="go" value="' + esc(state.addrDraft || state.addr) +
      '" placeholder="' + esc(t("ride.addrPh")) + '" aria-label="' + esc(t("ride.addrPh")) + '">' +
      '<button class="addbtn" data-act="addrgo" aria-label="' + esc(t("ride.custom")) + '">&#8594;</button></div>' +
      '<p class="hint">' + esc(t("ride.addrHint")) + "</p>" +
      destBlock();

    if (!p) {
      h += '<div class="band plain">' + esc(t("ride.customT")) + " " + esc(t("ride.customB")) + "</div>";
      h += '<div class="band">' + esc(t("ride.addrWarn")) + "</div>";
      h += taxiBlock();
      return h + sourcesBlock() + facts();
    }

    h += '<div class="card flat svc"><div class="card-h"><p class="card-t">' + esc(t("ride.nowT")) +
      '</p><p class="card-n mono">' + hhmm(now) + "</p></div>" +
      svcRow(metroLabel(rt), SVC[state.airport].metro, now) +
      (state.airport === "pvg" ? svcRow(t("ride.maglev"), SVC.pvg.maglev, now) : "") +
      (state.airport === "pvg" && p.id === "hqr" ? svcRow(t("ride.link"), SVC.pvg.link, now) : "") +
      "</div>";

    if (!anyRail) {
      h += '<div class="band bad"><strong>' + esc(t("ride.nightT")) + "</strong><br>" +
        esc(state.airport === "pvg" ? t("ride.nightPvg") : t("ride.nightSha")) + "</div>";
    }

    opts.forEach(function (o) {
      var shut = o.st === "shut";
      h += '<div class="opt' + (o.rec ? " rec" : "") + (shut ? " off" : "") + '">' +
        '<span class="oi">' + svg(SM[o.ic], "100%", 1.5) + "</span>" +
        '<div class="body"><div class="row"><span class="nm">' + esc(t(o.k)) +
        (o.rec ? '<span class="tag">' + esc(t("ride.rec")) + "</span>" : "") + "</span>" +
        '<span class="pr">' + esc(o.price) + "</span></div>" +
        '<p class="meta">' + o.time + " " + esc(t("ride.min")) + " \u00b7 " + esc(t(o.meta, o.metaVars)) + "</p>" +
        (o.note && !shut ? '<p class="note">' + esc(o.note) + "</p>" : "") +
        (o.bag ? '<p class="bag"><span class="bi">' + svg(SM.belt, "100%", 1.5) + "</span>" + esc(t(o.bag)) + "</p>" : "") +
        (shut ? '<p class="note off">' + esc(t("ride.notRun")) + " \u00b7 " + esc(t("ride.lastT")) + " " + hhmm(o.last) + "</p>" : "") +
        "</div></div>";
    });

    h += '<h2 style="margin-top:1.3rem">' + esc(t("ride.stepsT")) + '</h2><p class="sub">' + esc(t("ride.stepsS")) + "</p>";
    if (available.length) {
      h += '<div class="seg sm" style="margin-top:.6rem">';
      available.forEach(function (m) {
        var label = m === "maglev" ? t("ride.maglev") : m === "link" ? t("ride.link") : metroLabel(rt);
        h += '<button data-act="mode" data-v="' + m + '" class="' + (mode === m ? "on" : "") + '">' + esc(label) + "</button>";
      });
      h += "</div>";
      walkSteps(mode).forEach(function (k, i) {
        h += '<div class="wstep"><span class="wn">' + (i + 1) + "</span><span><span class=\"wt\">" +
          esc(t("w." + k + "t")) + '</span><span class="ws">' + esc(t("w." + k + "s")) + "</span></span></div>";
      });
    }
    /* The exit-sign photo belongs to the last step, so it sits right after them. */
    h += photo("exit");

    /* F-5 platform-direction card: getting on the wrong train is the hardest
       mistake to self-diagnose, and the terminus on the front board is the only
       cue. Text differs by airport because the direction sign does. */
    if (available.length) {
      h += '<div class="card flat" style="margin-top:.9rem"><p class="card-t">' + esc(t("ride.platT")) + "</p>" +
        '<p class="card-s">' + esc(state.airport === "pvg" ? t("ride.platPvg") : t("ride.platSha")) + "</p></div>";
    }

    /* F-9 "remind me to get off" card — a departure-side phrase, not a problem.
       The big Chinese line carries the station name so a seat neighbour or the
       conductor can act on it. */
    h += '<div class="card flat" style="margin-top:.9rem"><p class="card-t">' + esc(t("ride.remind")) + "</p>" +
      '<p class="card-s">' + esc(t("ride.remindCn")) + " \u00b7 " + esc(p ? p.st : "") + "</p>" +
      '<button class="btn sm" style="margin-top:.6rem" data-act="sheet" data-v="remind">' +
      esc(t("ride.remind")) + "</button></div>";

    h += taxiBlock();

    h += '<h2 style="margin-top:1.3rem">' + esc(t("ride.traps")) + "</h2>";
    ["1", "2", "3", "4"].forEach(function (n) {
      var open = state.openTrap[n];
      h += '<div class="acc' + (open ? " open" : "") + '"><button data-act="trap" data-v="' + n +
        '" aria-expanded="' + (!!open) + '" aria-controls="trapb' + n + '"><span class="dot"></span><span>' +
        esc(t("tr" + n + "t")) + '</span><span style="margin-left:auto;color:var(--text-secondary)">' + (open ? "\u2212" : "+") + "</span></button>" +
        '<div class="body" id="trapb' + n + '">' + esc(t("tr" + n + "b")) + "</div></div>";
    });

    h += sourcesBlock();

    h += '<div class="card flat" style="margin-top:1.1rem"><p class="card-t">' + esc(t("ride.handT")) + "</p>" +
      '<p class="card-s">' + esc(t("ride.handS")) + "</p></div>";
    return h + facts();
  }

  function renderPay() {
    var h = "<h1>" + esc(t("pay.title")) + '</h1><p class="sub">' + esc(t("pay.intro")) + "</p>";
    h += '<div class="band plain">' + esc(t("pay.flow")) + "</div>";

    h += '<div class="card"><div class="card-h"><p class="card-t">' + esc(t("pay.v1")) + '</p><span class="card-n">0 min</span></div>' +
      '<p class="card-s">' + esc(t("pay.v1s")) + "</p>" +
      '<ol class="steps"><li>' + esc(t("pay.c1")) + "</li>" +
      "<li>" + esc(t("pay.c2")) + "</li>" +
      "<li>" + esc(t("pay.c3")) + "</li></ol>" + photo("gate") + "</div>";

    h += '<div class="card"><p class="card-t">' + esc(t("pay.v2")) + '</p><p class="card-s">' + esc(t("pay.v2s")) + "</p>" +
      figAlipay() +
      '<a class="btn sm" style="display:inline-flex;align-items:center;text-decoration:none" href="https://global.alipay.com/" target="_blank" rel="noopener">' +
      esc(t("pay.alipayLink")) + "</a></div>";

    h += '<div class="card"><p class="card-t">' + esc(t("pay.v3")) + '</p><p class="card-s">' + esc(t("pay.v3s")) + "</p>" +
      '<div class="band bad" style="margin:.7rem 0 .6rem"><strong>' + esc(t("pay.wGate")) + "</strong><br>" + esc(t("pay.wGateB")) + "</div>" +
      '<div class="band" style="margin:0 0 .8rem">' + esc(t("pay.band")) + "</div>" +
      figWechat() +
      '<ol class="steps"><li>' + esc(t("pay.w1")) + "</li>" +
      "<li>" + esc(t("pay.w2")) + "</li><li>" + esc(t("pay.w3")) + "</li></ol></div>";

    h += '<div class="card"><p class="card-t">' + esc(t("pay.v4")) + '</p><p class="card-s">' + esc(t("pay.v4s")) + "</p>" +
      figQr() +
      '<ol class="steps"><li>' + esc(t("pay.k1")) + "</li>" +
      "<li>" + esc(t("pay.k2")) + "</li></ol>" + photo("ticket") + "</div>";

    h += '<div class="band plain">' + esc(t("pay.novideo")) + "</div>";

    h += '<div class="band bad"><strong>' + esc(t("pay.failT")) + "</strong><br>" + esc(t("pay.failB")) + "</div>";

    h += '<h2 style="margin-top:1.3rem">' + esc(t("pay.fixT")) + '</h2><p class="sub">' + esc(t("pay.fixS")) + "</p>";
    [["pay.f1", "pay.f1s"], ["pay.f2", "pay.f2s"], ["pay.f3", "pay.f3s"], ["pay.f4", "pay.f4s"]].forEach(function (f, i) {
      h += fixRow(i + 1, f[0], f[1]);
    });

    return h + sourcesBlock() + facts();
  }

  function renderSim() {
    var s = state.sim;
    var h = '<div class="sim"><div class="prog">';
    for (var i = 0; i < SIM.length; i++) h += (i < s.i || s.done) ? "\u25cf" : "\u25cb";
    h += "</div>";
    if (s.done) {
      /* The practice ticket mirrors the journey actually on screen, not a
         fixed ¥9 which only happened to be Pudong to People's Square. */
      var rr = routeFor(state.airport, place());
      var sfare = fare(rr ? rr.km : 38);
      h += '<p class="q">' + esc(t("sim.doneT")) + " \u00b7 \u00a5" + sfare + '</p><p class="h">' + esc(t("sim.doneH")) + "</p>" +
        '<div class="ticket"><p style="margin:0;font-size:.8rem">' + esc(t("sim.ticketT")) + "</p>" +
        '<p class="amt">\u00a5' + sfare + "</p>" +
        '<p style="margin:.2rem 0 0;font-size:.72rem;color:var(--text-secondary)">' + esc(t("home.facts")) + "</p></div>" +
        '<div class="band ok" style="margin:.6rem 0 0">' + esc(t("practice.doneB")) + "</div>" +
        '<button class="btn block" style="margin-top:.6rem" data-act="simReset">' + esc(t("practice.again")) + "</button>";
      return h + "</div>";
    }
    var st = SIM[s.i];
    h += '<p class="q">' + esc(t(st.q)) + '</p><p class="h">' + esc(t(st.h)) + '</p><div class="o">';
    st.o.forEach(function (o, idx) {
      h += '<button data-act="simPick" data-v="' + idx + '"><span class="l">' + esc(o[0]) + "</span>" +
        (o[1] ? '<span class="s">' + esc(t(o[1])) + "</span>" : "") + "</button>";
    });
    h += '</div><div class="fb">' + esc(s.fb) + "</div></div>";
    return h;
  }

  function renderPractice() {
    var h = "<h1>" + esc(t("practice.title")) + '</h1><p class="sub">' + esc(t("practice.sub")) + "</p>";
    h += '<div id="simBox" style="margin:.9rem 0 1.2rem">' + renderSim() + "</div>";
    h += '<h2 style="margin-top:1.2rem">' + esc(t("ph.machineT")) + "</h2>" + photo("tvm") + figMachine();
    h += "<h2>" + esc(t("practice.gateT")) + '</h2><p class="sub">' + esc(t("practice.gateS")) + "</p>";
    h += '<div class="gate' + (state.gate ? " tapped" : "") + '" data-act="gate" role="button" tabindex="0" aria-pressed="' + state.gate + '">' +
      '<svg viewBox="0 0 300 130" aria-hidden="true">' +
      '<rect x="34" y="26" width="18" height="82" rx="7" fill="var(--border-subtle)"/>' +
      '<rect x="248" y="26" width="18" height="82" rx="7" fill="var(--border-subtle)"/>' +
      '<circle class="reader" cx="50" cy="66" r="13" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path class="lane" d="M92 66 H226" stroke-width="2" stroke-dasharray="7 7" fill="none"/>' +
      '<path d="M212 58l12 8-12 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".35"/>' +
      '<text class="open" x="158" y="46" text-anchor="middle">' + esc(t("practice.gateOpen")) + '</text>' +
      '<text x="50" y="106" text-anchor="middle" font-size="11" fill="var(--text-secondary)">' + esc(t("practice.tap")) + '</text>' +
      "</svg></div>" +
      '<p class="cap">' + esc(state.gate ? t("practice.outCap") : t("practice.tapCap")) + "</p>";
    return h + photoCredits() + facts();
  }

  var PHRASES = [
    "\u5237\u4e0d\u5f00\u8fd9\u5f20\u5361",
    "\u6211\u8981\u5145\u503c 50 \u5143",
    "\u6211\u5750\u8fc7\u7ad9\u4e86",
    "\u6211\u8981\u4e70\u4e00\u5f20\u53bb\u4eba\u6c11\u5e7f\u573a\u7684\u5355\u7a0b\u7968",
    "\u8fd9\u53f0\u673a\u5668\u4e0d\u6536\u6211\u7684\u5361",
    "\u8bf7\u5e26\u6211\u53bb\u8fd9\u4e2a\u5730\u5740"
  ];
  /* Reverse cards: the visitor points at what the staff member just said.
     The big line stays Chinese for the staff member to read (never translated,
     per the same rule as PHRASES); the small line is the visitor's own language. */
  var REV_CN = {
    r1: "\u8bf7\u5230\u7a97\u53e3\u529e\u7406",                 // 请到窗口办理
    r2: "\u8bf7\u6362\u4e00\u53f0\u552e\u7968\u673a",             // 请换一台售票机
    r3: "\u8bf7\u5230\u53e6\u4e00\u4fa7\u7684\u6539\u672d",         // 请到另一侧的闸机
    r4: "\u8bf7\u5e2e\u6211\u5145\u503c\u6216\u8865\u7968"         // 请帮我充值或补票
  };

    /* Caps mirror nothing on the server (there is no server of our own), so they
     exist to keep casual input reasonable and to bound what reaches the table.
     The value is clamped again at submit time — maxlength alone is bypassable. */
  var FB_LIMITS = { msg: 800, contact: 120 };
var FB_CATS = ["bug", "fact", "idea", "other"];

  /* F-2 "point at the screen": the visitor cannot describe the problem in
     words, so they pick the picture that matches and get one action plus a
     Chinese card. Pure SVG, works offline. cn = big Chinese line for staff. */
  var PROBLEMS = [
    { ic: "gate",    t: "pb.gateT",    a: "pb.gateA",    cn: "\u95f8\u673a\u6253\u4e0d\u5f00\uff0c\u8bf7\u5e2e\u6211\u770b\u4e00\u4e0b" },
    { ic: "card",    t: "pb.balT",     a: "pb.balA",     cn: "\u6211\u7684\u5361\u4f59\u989d\u4e0d\u8db3\uff0c\u8bf7\u544a\u8bc9\u6211\u600e\u4e48\u5145\u503c" },
    { ic: "card",    t: "pb.cardT",    a: "pb.cardA",    cn: "\u8fd9\u53f0\u673a\u5668\u4e0d\u6536\u6211\u7684\u5361" },
    { ic: "machine", t: "pb.swallowT", a: "pb.swallowA", cn: "\u6211\u7684\u7968\u88ab\u673a\u5668\u541e\u4e86\uff0c\u8bf7\u5e2e\u6211" },
    { ic: "exit",    t: "pb.lostT",    a: "pb.lostA",    cn: "\u6211\u8ff7\u8def\u4e86\uff0c\u8bf7\u5e2e\u6211\u6307\u8def" },
    { ic: "topup",   t: "pb.topupT",   a: "pb.topupA",   cn: "\u6211\u8981\u5145\u503c\uff0c\u8bf7\u5e2e\u6211" },
    { ic: "metro",   t: "pb.passedT",  a: "pb.passedA",  cn: "\u6211\u5750\u8fc7\u7ad9\u4e86\uff0c\u8bf7\u5e2e\u6211\u56de\u53bb" },
    { ic: "window",  t: "pb.readT",    a: "pb.readA",    cn: "\u6211\u770b\u4e0d\u61c2\u5c4f\u5e55\uff0c\u8bf7\u5e2e\u6211" }
  ];

  function renderFeedbackForm() {
    var f = state.fb;
    var cfg = window.SLK_CONFIG || {};
    var h = '<section class="card" id="fbCard" aria-labelledby="fbTitle">' +
      '<p class="card-t" id="fbTitle">' + esc(t("fb.cardT")) + "</p>" +
      '<p class="card-s">' + esc(t("fb.cardS")) + "</p>" +
      (/github\.io$/.test(location.host) ? '<p class="hint">' + esc(t("fb.mirrorNote")) + "</p>" : "") +
      '<div class="fbform" style="margin-top:.9rem">' +
      '<div class="fld"><label id="fbCatL">' + esc(t("fb.catT")) + "</label>" +
      '<div class="cats" role="group" aria-labelledby="fbCatL">';
    FB_CATS.forEach(function (c) {
      h += '<button type="button" class="cat' + (f.cat === c ? " on" : "") +
        '" data-act="fbcat" data-v="' + c + '" aria-pressed="' + (f.cat === c) + '">' +
        esc(t("fb.cat." + c)) + "</button>";
    });
    h += "</div></div>" +
      '<div class="fld"><label for="fbMsg">' + esc(t("fb.msgT")) + "</label>" +
      '<textarea id="fbMsg" data-fbfield="msg" maxlength="' + FB_LIMITS.msg + '" placeholder="' + esc(t("fb.msgPh")) + '">' + esc(f.msg) + "</textarea>" +
      '<span class="fbcount" id="fbCount">' + (f.msg ? String(f.msg).length : 0) + " / " + FB_LIMITS.msg + "</span></div>" +
      '<div class="fld"><label for="fbMail">' + esc(t("fb.contactT")) +
      ' <span class="hint">' + esc(t("fb.contactPh")) + "</span></label>" +
      '<input type="email" id="fbMail" data-fbfield="contact" maxlength="' + FB_LIMITS.contact + '" autocomplete="email" inputmode="email" value="' + esc(f.contact) + '"></div>' +
      /* Honeypot: positioned off-screen, aria-hidden and tab-disabled. Humans
         never see or fill it; a naive bot fills every input and is silently
         dropped at submit time. */
      '<div class="hp-field" aria-hidden="true">' +
      '<input id="fbHp" type="text" data-fbfield="hp" tabindex="-1" autocomplete="off" placeholder="Website"></div>' +
      '<button class="btn primary block" data-act="fbsend"' + (f.busy ? " disabled" : "") + ">" +
      esc(f.busy ? t("fb.sending") : t("fb.send")) + "</button>" +
      '<p class="fbnote">' + esc(t("fb.privacy")) + "</p>" +
      '<p class="fbnote sm">' + esc(t("fb.privacy2")) + " " + esc(t("fb.privacy3")) + "</p>";
    if (cfg.repoUrl) {
      h += '<a class="ghlk" href="' + esc(cfg.repoUrl) + '/issues/new" target="_blank" rel="noopener">' +
        esc(t("fb.github")) + " &#8599;</a>";
    }
    return h + "</div></section>";
  }

  /* Lazily create ONE cloud client from publicConfig (SDK loads via defer). */
  function getCloud() {
    if (window.__slkCloud) return window.__slkCloud;
    var cfg = window.SLK_CONFIG || {};
    var c = cfg.cloud || {};
    if (typeof WorkBuddyCloud === "undefined" || !c.endpoint || !c.publishableKey) return null;
    try {
      window.__slkCloud = WorkBuddyCloud.createWorkBuddyCloud({
        endpoint: c.endpoint,
        oauthRelayBaseUrl: c.oauthRelayBaseUrl,
        publishableKey: c.publishableKey
      });
      return window.__slkCloud;
    } catch (e) { return null; }
  }

  /* ---------- anonymous usage counters (O-13) ----------
     Four events only, no device fingerprint, no IP stored, no cross-site ID.
     A random session id ties events within one visit so a "practice completion
     rate" is computable; it dies with the tab. Every write is best-effort: a
     failed counter must never block the app or surface an error. Fire-and-forget. */
  var TRACKED = {};
  function sessionId() {
    try {
      var s = sessionStorage.getItem("slk_sid");
      if (!s) {
        s = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() :
          "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem("slk_sid", s);
      }
      return s;
    } catch (e) { return null; }
  }
  function track(event) {
    if (TRACKED[event]) return;   /* one row per event per session */
    TRACKED[event] = true;
    var cloud = getCloud();
    if (!cloud || !cloud.database) return;
    try {
      cloud.database.from("events").insert({ event: event, lang: state.lang, session_id: sessionId() })
        .catch(function () {});
    } catch (e) {}
  }

  /* Fallback: forward by email if the cloud write fails. */
  function feedbackTarget() {
    /* The mailbox must never be shipped in plain text: scrapers read config.js
       and the network tab. FormSubmit issues a random string ("invisible
       email") that stands in for the address, so prefer it and keep the naked
       address only as a fork-compatibility fallback. */
    var cfg = window.SLK_CONFIG || {};
    var token = (cfg.feedbackToken || "").trim();
    if (token) return token;
    var legacy = (cfg.legacyEmail || cfg.feedbackEmail || "").trim();
    if (legacy && legacy.indexOf("@") > 0 && legacy.indexOf("YOUR_EMAIL") !== 0) return legacy;
    return "";
  }

  function emailFallback(row, done) {
    var target = feedbackTarget();
    if (!target) { done(false); return; }
    var payload = {
      _subject: "SLK feedback \u00b7 " + row.type + " \u00b7 " + row.language,
      _replyto: row.contact || "noreply@example.com",
      type: row.type, message: row.message, language: row.language, page: row.page
    };
    fetch("https://formsubmit.co/ajax/" + encodeURIComponent(target), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        done(res.ok && res.j && (res.j.success === true || res.j.success === "true" || res.j.status === "success"));
      }).catch(function () { done(false); });
  }

  function sendFeedback(btn) {
    var f = state.fb;
    /* Honeypot filled = bot. Pretend it worked so the bot stops retrying, but
       send nothing. Never reveal the mechanism to the caller. */
    if (f.hp) {
      state.fb = { cat: "bug", msg: "", contact: "", busy: false };
      var hc = document.getElementById("fbCard");
      if (hc) hc.innerHTML = renderFeedbackForm().replace(/^<section[^>]*>/, "").replace(/<\/section>$/, "");
      toast(t("fb.ok"));
      return;
    }
    /* 60-second local cooldown: stops an impatient human (or a simple script)
       from firing the anonymous INSERT repeatedly. Server-side RLS still
       permits INSERT by design; this is the client-side courtesy layer. */
    var last = 0;
    try { last = parseInt(localStorage.getItem("slk_fb_last") || "0", 10) || 0; } catch (e) {}
    if (Date.now() - last < 60000) { toast(t("fb.cooldown")); return; }
    if (!navigator.onLine) { toast(t("fb.offline")); return; }
    /* maxlength keeps honest typing within bounds; a paste or scripted insert
       does not fire it, so the cap is enforced again here. */
    if ((f.msg || "").length > FB_LIMITS.msg) { toast(t("fb.tooLong")); return; }
    var msg = clamp((f.msg || "").trim(), FB_LIMITS.msg);
    if (!msg) { toast(t("fb.empty")); return; }
    f.busy = true;
    var card = document.getElementById("fbCard");
    if (card) card.innerHTML = renderFeedbackForm().replace(/^<section[^>]*>/, "").replace(/<\/section>$/, "");

    var row = { type: f.cat, message: msg, language: state.lang, page: clamp(f.page || state.tab, 32) };
    var contact = clamp((f.contact || "").trim(), FB_LIMITS.contact);
    if (contact) row.contact = contact;

    var done = function (ok) {
      if (ok) {
        try { localStorage.setItem("slk_fb_last", String(Date.now())); } catch (e) {}
        state.fb = { cat: "bug", msg: "", contact: "", busy: false };
        toast(t("fb.ok"));
      } else {
        state.fb.busy = false;
        toast(t("fb.fail"));
      }
      var c2 = document.getElementById("fbCard");
      if (c2) c2.innerHTML = renderFeedbackForm().replace(/^<section[^>]*>/, "").replace(/<\/section>$/, "");
    };

    var cloud = getCloud();
    if (cloud && cloud.database) {
      /* Primary path: persist to the cloud database (anonymous insert). */
      cloud.database.from("feedback").insert(row).then(function (res) {
        if (res && res.error) { emailFallback(row, done); return; }
        done(true);
      }).catch(function () { emailFallback(row, done); });
    } else {
      /* SDK not ready / unavailable: fall back to email forwarding. */
      emailFallback(row, done);
    }
  }

  function renderHelp() {
    var h = "<h1>" + esc(t("help.title")) + '</h1><p class="sub">' + esc(t("help.sub")) + "</p>" +
      '<p class="hint" style="margin-top:.5rem">' + esc(t("help.enlarge")) + "</p>";
    PHRASES.forEach(function (cn, i) {
      h += '<button class="staff' + (i === 0 ? " big" : "") + '" data-act="sheet" data-v="p' + i + '">' +
        '<span class="cn">' + esc(cn) + '</span><span class="en">' + esc(t("help.p" + (i + 1))) + "</span></button>";
    });
    h += '<h2 style="margin-top:1.3rem">' + esc(t("help.revT")) + '</h2><p class="sub">' + esc(t("help.revS")) + "</p>";
    h += '<div class="rev" style="margin-top:.6rem">';
    ["r1", "r2", "r3", "r4"].forEach(function (k, i) {
      /* Full-screen card, not a 3.2s toast: the whole point is handing the
         phone to a staff member, who needs time to read the big Chinese line. */
      h += '<button class="item" data-act="sheet" data-v="' + k + '" aria-label="' + esc(t("help." + k)) + '">' +
        '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        BIG[["window", "machine", "gate", "topup"][i]] + "</svg><span>" + esc(t("help." + k)) + "</span></button>";
    });
    h += "</div>";

    /* F-2 point-at-the-screen: pick the picture, get one action + a Chinese card. */
    h += '<h2 style="margin-top:1.3rem">' + esc(t("pb.title")) + '</h2><p class="sub">' + esc(t("pb.sub")) + "</p>";
    h += '<div class="pbgrid">';
    PROBLEMS.forEach(function (p, i) {
      h += '<button class="pbitem" data-act="problem" data-v="' + i + '">' +
        '<span class="pbic">' + svg(PBICON[p.ic], "100%", 1.6) + "</span>" +
        "<span>" + esc(t(p.t)) + "</span></button>";
    });
    h += "</div>";

    h += '<div style="margin-top:1.1rem"><div class="hot"><span class="k">' + esc(t("help.hotK")) + '</span><span class="v">' + esc(t("help.hotV")) + '</span></div>' +
      '<div class="hot"><span class="k">' + esc(t("help.cenK")) + '</span><span class="v">' + esc(t("help.cenV")) + "</span></div></div>";
    h += '<div class="card flat" style="margin-top:1.1rem"><p class="card-t">' + esc(t("share.cardT")) + "</p>" +
      '<p class="card-s">' + esc(t("share.s")) + "</p>" +
      '<button class="btn block" style="margin-top:.7rem" data-act="share">' + esc(t("share.btn")) + "</button></div>";
    h += '<div style="margin-top:1.5rem">' + renderFeedbackForm() + "</div>";
    return h + facts();
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastTimer);
    /* 1.6 s was too short for a non-native reader to finish the sentence. */
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, 3200);
  }

  /* One polite live region for page changes only — the old aria-live on
     .page re-read the whole screen after every tap. */
  function announce(msg) {
    var el = document.getElementById("announce");
    if (!el) return;
    el.textContent = "";
    setTimeout(function () { el.textContent = msg; }, 60);
  }

  /* ---------- real photos ----------
     Source: Wikimedia Commons, licence and author in PHOTO_CREDITS. Cropped and
     resized to 800 px. The vector figures stay: a photo tells you what it looks
     like, the figure tells you where to tap. */
  var PHOTOS = {
    tvm:    { src: "photos/tvm.jpg", cap: "ph.tvm", w: 800, h: 600 },
    gate:   { src: "photos/gate.jpg", cap: "ph.gate", w: 800, h: 600 },
    ticket: { src: "photos/ticket.jpg", cap: "ph.ticket", w: 800, h: 511 },
    exit:   { src: "photos/gate-open.jpg", cap: "ph.exit", w: 800, h: 600 }
  };
  var PHOTO_CREDITS = [
    ["https://commons.wikimedia.org/wiki/File:New_TVM_at_Shanghai_Metro_Qufu_Rd._Station_in_China_20260628.jpg", "4084470 0.smil", "CC BY 4.0"],
    ["https://commons.wikimedia.org/wiki/File:Ticket_Gate_at_Shanghai_Metro_Hongbaoshi_Rd._Metro_Station_20260510.jpg", "4084470 0.smil", "CC BY 4.0"],
    ["https://commons.wikimedia.org/wiki/File:Exit_gates_at_Nenjiang_Road_station-20260711.jpg", "Shwangtianyuan", "CC BY-SA 4.0"],
    ["https://commons.wikimedia.org/wiki/File:Shanghai_Metro_Single_Journey_Ticket_with_QR_code-20260812.jpg", "Shwangtianyuan", "CC BY-SA 4.0"]
  ];
  function photo(k) {
    var p = PHOTOS[k];
    return '<figure class="ph"><img src="' + p.src + '" alt="" width="' + p.w + '" height="' + p.h + '" loading="lazy">' +
      "<figcaption>" + esc(t(p.cap)) + "</figcaption></figure>";
  }
  function photoCredits() {
    return '<div class="card flat" style="margin-top:.9rem"><p class="card-t">' + esc(t("ph.creditT")) + "</p>" +
      '<p class="card-s">' + esc(t("ph.creditS")) + '</p><ul class="srcs">' +
      PHOTO_CREDITS.map(function (c) {
        return '<li><a href="' + esc(safeUrl(c[0])) + '" target="_blank" rel="noopener">' + esc(c[1]) + " \u00b7 " + esc(c[2]) + " &#8599;</a></li>";
      }).join("") + "</ul></div>";
  }

  /* ---------- modal focus management ----------
     A full-screen card claims to be a dialog (role="dialog" aria-modal), so the
     background must actually be inert: not tabbable, not scrollable, and focus
     returns to whatever opened it when the dialog closes. Without this, a
     screen-reader user can Tab into the page behind the card. */
  var modalReturnFocus = null;
  function lockBackground() {
    if (modalReturnFocus) return; /* already locked by another dialog */
    modalReturnFocus = document.activeElement;
    var app = document.getElementById("app");
    if (app) app.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
  }
  function unlockBackground() {
    var app = document.getElementById("app");
    if (app) app.removeAttribute("inert");
    document.body.style.overflow = "";
    var back = modalReturnFocus;
    modalReturnFocus = null;
    if (back && typeof back.focus === "function" && document.contains(back)) {
      try { back.focus({ preventScroll: true }); } catch (e) { back.focus(); }
    }
  }
  /* Wake Lock: the core action is handing the phone over, screen up. A phone
     that dims after 30 s defeats it. Best-effort — iOS Safari does not support
     the API, so it degrades to a one-time hint instead of failing. */
  var wakeLock = null;
  function acquireWake() {
    try {
      if ("wakeLock" in navigator && navigator.wakeLock.request) {
        navigator.wakeLock.request("screen").then(function (l) { wakeLock = l; }).catch(function () {});
      } else if (!sessionStorage.getItem("slk_wakehint")) {
        sessionStorage.setItem("slk_wakehint", "1");
        toast(t("sheet.wakeHint"));
      }
    } catch (e) {}
  }
  function releaseWake() {
    if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
  }

  /* ---------- share ---------- */

  /* Share the URL you are actually on: the two entry points (the share-code
     host and the public Pages copy) are not interchangeable, and a friend on
     a Chinese network cannot open github.io. */
  function shareUrl() {
    try {
      var u = new URL(location.href);
      u.hash = "";
      if (state.lang === "en") u.searchParams.delete("lang");
      else u.searchParams.set("lang", state.lang);
      return u.toString();
    } catch (e) { return location.href; }
  }
  function qrSrc() {
    var host = location.host;
    if (/github\.io$/.test(host)) return "icons/qr-public.svg";
    if (host.indexOf("shanghai-landing-kit.app.workbuddy.host") > -1) return "icons/qr-live.svg";
    /* A fork or a custom domain must never print somebody else's QR code. */
    return "";
  }
  function legacyCopy() {
    var inp = document.querySelector(".sh-url");
    if (!inp) { toast(t("share.copyfail")); return; }
    inp.focus();
    inp.select();
    try { document.execCommand("copy"); toast(t("share.copied")); }
    catch (e) { toast(t("share.copyfail")); }
  }
  function copyShare() {
    var url = shareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast(t("share.copied")); }, legacyCopy);
    } else legacyCopy();
  }
  /* Generic copy for the "copy Chinese address" button (F-3). Falls back to a
     temporary textarea + execCommand on browsers without the async clipboard
     API, which is still common in older in-app WebViews. */
  function copyText(text, okMsg) {
    var s = String(text || "");
    if (!s) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(s).then(function () { toast(okMsg); }, function () { legacyCopyText(s, okMsg); });
    } else legacyCopyText(s, okMsg);
  }
  function legacyCopyText(s, okMsg) {
    try {
      var ta = document.createElement("textarea");
      ta.value = s; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
      toast(okMsg);
    } catch (e) { toast(t("share.copyfail")); }
  }
  /* F-8 share card: draw the "first 30 minutes" as an image, locally, with no
     personal data. Shares via the native sheet when file-sharing is supported,
     otherwise falls back to a download. All drawing is on a detached canvas. */
  function makeShareCard() {
    try {
      var W = 1080, H = 1080, pad = 96;
      var cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      var g = cv.getContext("2d");
      if (!g) { toast(t("card.fail")); return; }
      g.fillStyle = "#0E1117"; g.fillRect(0, 0, W, H);
      g.fillStyle = "#7AA2FF"; g.fillRect(0, 0, W, 10);
      g.fillStyle = "#F2F5F9"; g.font = "700 64px -apple-system, system-ui, sans-serif";
      wrapText(g, t("card.title"), pad, 200, W - pad * 2, 78);
      g.fillStyle = "#B6C0CF"; g.font = "400 40px -apple-system, system-ui, sans-serif";
      g.fillText(t("brand.title"), pad, H - 180);
      g.fillStyle = "#7AA2FF"; g.font = "600 34px -apple-system, system-ui, sans-serif";
      g.fillText(new URL(shareUrl()).host + new URL(shareUrl()).pathname, pad, H - 120);
      var steps = [["s0", t("home.s1")], ["s1", t("home.s2")], ["s2", t("home.s3")]];
      var y0 = 340;
      steps.forEach(function (s, i) {
        var done = !!state.done[s[0]];
        var y = y0 + i * 130;
        g.beginPath(); g.arc(pad + 30, y, 30, 0, Math.PI * 2);
        g.fillStyle = done ? "#7FD39B" : "#2C3442"; g.fill();
        if (done) { g.fillStyle = "#0E1117"; g.font = "700 34px system-ui"; g.fillText("\u2713", pad + 18, y + 12); }
        g.fillStyle = "#F2F5F9"; g.font = "500 46px -apple-system, system-ui, sans-serif";
        g.fillText(s[1], pad + 90, y + 16);
      });
      var blob = null;
      if (cv.toBlob) {
        cv.toBlob(function (b) { afterBlob(b); }, "image/png");
        return;
      }
      toast(t("card.fail"));
    } catch (e) { toast(t("card.fail")); }

    function wrapText(g2, text, x, y, maxW, lh) {
      var s = String(text);
      /* Chinese and Japanese have no spaces: splitting on them treated a whole
         sentence as one word and printed it straight off the canvas. */
      var cjk = /[\u2E80-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/.test(s);
      var units = cjk ? s.split("") : s.split(" ");
      var sep = cjk ? "" : " ", line = "", yy = y;
      units.forEach(function (w) {
        var test = line ? line + sep + w : w;
        if (g2.measureText(test).width > maxW && line) { g2.fillText(line, x, yy); line = w; yy += lh; }
        else line = test;
      });
      if (line) g2.fillText(line, x, yy);
    }
    function afterBlob(b) {
      if (!b) { toast(t("card.fail")); return; }
      var file = null;
      try { file = new File([b], "shanghai-landing.png", { type: "image/png" }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: t("card.title") }).catch(function () {});
      } else {
        var url = URL.createObjectURL(b);
        var a = document.createElement("a");
        a.href = url; a.download = "shanghai-landing.png";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      }
    }
  }

  function nativeShare() {
    if (!navigator.share) { copyShare(); return; }
    navigator.share({ title: t("share.title"), text: t("share.text"), url: shareUrl() })
      .catch(function () { /* cancelled — nothing to report */ });
  }
  function openShare() {
    var el = document.getElementById("shsheet");
    if (!el) return;
    var url = shareUrl();
    var hasNative = typeof navigator.share === "function";
    el.innerHTML = '<div class="sh-panel" role="dialog" aria-modal="true" aria-label="' + esc(t("share.t")) + '">' +
      '<button class="sheet-x" data-act="shareclose" aria-label="' + esc(t("sheet.close")) + '">&#10005;</button>' +
      '<p class="sh-t">' + esc(t("share.t")) + "</p>" +
      '<p class="sh-s">' + esc(t("share.s")) + "</p>" +
      (hasNative ? '<button class="btn primary block" data-act="sharenative">' + esc(t("share.native")) + "</button>" : "") +
      '<button class="btn block' + (hasNative ? "" : " primary") + '" data-act="sharecopy">' + esc(t("share.copy")) + "</button>" +
      '<button class="btn block" data-act="sharecard">' + esc(t("card.make")) + "</button>" +
      (qrSrc() ? '<div class="sh-qr"><img src="' + qrSrc() + '" alt="" width="168" height="168" loading="lazy">' +
      '<p class="cap">' + esc(t("share.qr")) + "</p></div>" : "") +
      '<input class="sh-url" type="text" readonly value="' + esc(url) + '" aria-label="' + esc(t("share.copy")) + '">' +
      '<p class="hint">' + esc(t("share.note")) + "</p></div>";
    lockBackground();
    el.hidden = false;
    var x = el.querySelector(".sheet-x");
    if (x) x.focus();
  }
  function closeShare() {
    var el = document.getElementById("shsheet");
    if (!el || el.hidden) return;
    el.hidden = true;
    el.innerHTML = "";
    unlockBackground();
  }

  /* Full-screen card: the whole point of a Chinese phrase is handing the
     phone over, so it has to fill the screen at arm's length. */
  function sheetContent(v) {
    if (v === "remind") {
      var pp = place();
      var stName = pp ? pp.st : "";
      /* Big Chinese line for a seat neighbour / conductor; small line in the
         visitor's own language describes the same request. */
      return { phrase: "", big: "\u8bf7\u63d0\u9192\u6211\u5728" + stName + "\u4e0b\u8f66", sub: t("ride.remind") + " \u00b7 " + stName };
    }
    if (v === "dest") {
      /* The phrase on this card is read by the driver, so it must stay
         Chinese whatever the visitor's interface language is. */
      var p = place();
      if (p) return { phrase: PHRASES[5], big: p.zh, sub: t("pl." + p.id) };
      return { phrase: PHRASES[5], big: state.addr, sub: t("help.p6") };
    }
    /* Reverse cards r1..r4: big line is Chinese for staff, small line is the
       visitor's language. Reuses the same full-screen card as PHRASES. */
    if (v && v.charAt(0) === "r" && REV_CN[v]) {
      return { phrase: "", big: REV_CN[v], sub: t("help." + v) };
    }
    var i = parseInt(String(v).slice(1), 10) || 0;
    return { phrase: "", big: PHRASES[i] || "", sub: t("help.p" + (i + 1)) };
  }

  /* F-2: the picked problem opens a card with (1) the one action, in the
     visitor's language, and (2) the Chinese line to show staff. Big Chinese
     stays Chinese for the staff member, same rule as PHRASES. */
  function openProblem(i) {
    var p = PROBLEMS[i];
    if (!p) return;
    var el = document.getElementById("sheet");
    if (!el) return;
    track("sheet_open");
    el.innerHTML = '<div class="sheet-panel" role="dialog" aria-modal="true" aria-label="' + esc(t(p.t)) + '">' +
      '<button class="sheet-x" data-act="sheetclose" aria-label="' + esc(t("sheet.close")) + '">&#10005;</button>' +
      '<p class="sheet-ph">' + esc(t(p.a)) + "</p>" +
      '<p class="sheet-big">' + esc(p.cn) + "</p>" +
      '<p class="sheet-note">' + esc(t("sheet.driver")) + "</p></div>";
    lockBackground();
    acquireWake();
    el.hidden = false;
    el.classList.add("on");
    var x = el.querySelector(".sheet-x");
    if (x) x.focus();
  }

  /* F-7 changelog: a scannable list of fare/time re-checks. Lighter than a full
     card (no wake lock needed — the reader is not hand-of-phone to anyone). */
  function openChangelog() {
    var el = document.getElementById("sheet");
    if (!el) return;
    var log = window.CHANGELOG || [];
    function group(kind, title) {
      var rows = log.filter(function (e) { return (e.kind || "app") === kind; }).map(function (e) {
        var line = (state.lang === "zh" && e.zh) || e[state.lang] || e.en;
        var src = e.src ? ' <a class="logsrc" href="' + esc(safeUrl(e.src)) + '" target="_blank" rel="noopener">' + esc(t("log.src")) + " &#8599;</a>" : "";
        return '<li class="logitem"><span class="logdate mono">' + esc(e.date) + "</span>" +
          '<span class="logtext">' + esc(line) + src + "</span></li>";
      });
      return rows.length ? '<p class="sheet-sub loghead">' + esc(title) + '</p><ul class="loglist">' + rows.join("") + "</ul>" : "";
    }
    var items = group("fact", t("log.facts")) + group("app", t("log.app"));
    el.innerHTML = '<div class="sheet-panel logpanel" role="dialog" aria-modal="true" aria-label="' + esc(t("log.title")) + '">' +
      '<button class="sheet-x" data-act="sheetclose" aria-label="' + esc(t("sheet.close")) + '">&#10005;</button>' +
      '<p class="sheet-ph">' + esc(t("log.title")) + "</p>" +
      '<p class="sheet-sub" style="margin-top:.2rem">' + esc(t("log.sub")) + "</p>" +
      '<div class="loggroups">' + items + "</div></div>";
    lockBackground();
    el.hidden = false;
    el.classList.add("on");
    var x = el.querySelector(".sheet-x");
    if (x) x.focus();
  }

  function openSheet(v) {
    var c = sheetContent(v);
    var el = document.getElementById("sheet");
    if (!el) return;
    track("sheet_open");
    el.innerHTML = '<div class="sheet-panel" role="dialog" aria-modal="true" aria-label="' + esc(c.big) + '">' +
      '<button class="sheet-x" data-act="sheetclose" aria-label="' + esc(t("sheet.close")) + '">&#10005;</button>' +
      (c.phrase ? '<p class="sheet-ph">' + esc(c.phrase) + "</p>" : "") +
      '<p class="sheet-big">' + esc(c.big) + "</p>" +
      (c.sub ? '<p class="sheet-sub">' + esc(c.sub) + "</p>" : "") +
      '<p class="sheet-note">' + esc(t("sheet.driver")) + "</p></div>";
    lockBackground();
    acquireWake();
    el.hidden = false;
    el.classList.add("on");
    var x = el.querySelector(".sheet-x");
    if (x) x.focus();
  }
  function closeSheet() {
    var el = document.getElementById("sheet");
    if (!el || el.hidden) return;
    el.classList.remove("on");
    el.hidden = true;
    el.innerHTML = "";
    releaseWake();
    unlockBackground();
  }

  function applyFs() {
    document.documentElement.setAttribute("data-fs", state.fs);
    var b = document.getElementById("fsBtn");
    if (b) {
      b.textContent = state.fs === "md" ? "Aa" : state.fs === "lg" ? "Aa+" : "Aa++";
      b.setAttribute("aria-label", t("ui.fs") + ": " + state.fs);
    }
  }

  /* Replacing #page's children drops the scroll container back to the top.
     That is only wanted when the reader asks for a different screen (tab,
     back button), so resetting has to be requested explicitly: everything
     else — a mode switch, an opened trap, a ticked item — must leave the
     reader exactly where they were. */
  function render(resetTop) {
    var map = { home: renderHome, ride: renderRide, pay: renderPay, practice: renderPractice, help: renderHelp };
    var pg = document.getElementById("page");
    var keep = resetTop || !pg ? 0 : pg.scrollTop;
    pg.innerHTML = map[state.tab]();
    document.documentElement.lang = state.lang;
    document.title = t("brand.title");
    var tn = document.getElementById("tbName");
    if (tn) tn.textContent = t("ui.appName");
    var sb = document.getElementById("shBtn");
    if (sb) sb.setAttribute("aria-label", t("share.btn"));
    var off = document.getElementById("sbOffline");
    if (off) off.textContent = t("ui.offline");
    var nb = document.getElementById("tabbar");
    nb.setAttribute("aria-label", t("ui.nav"));
    nb.innerHTML = TABS.map(function (k) {
      return '<button class="tab' + (state.tab === k ? " on" : "") + '" data-act="tab" data-v="' + k + '" aria-current="' + (state.tab === k ? "page" : "false") + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        ICON[k] + "</svg><span>" + esc(t("nav." + k)) + "</span></button>";
    }).join("");
    var lb = document.getElementById("langBar");
    lb.innerHTML = [["en", "English"], ["ja", "\u65e5\u672c\u8a9e"], ["ko", "\ud55c\uad6d\uc5b4"], ["zh", "\u4e2d\u6587"]].map(function (l) {
      return '<button class="langchip' + (state.lang === l[0] ? " on" : "") + '" data-act="lang" data-v="' + l[0] + '" lang="' + l[0] + '" aria-pressed="' + (state.lang === l[0]) + '">' + l[1] + "</button>";
    }).join("");
    if (pg) pg.scrollTop = keep;
  }

  /* A phone left in the arrivals hall must not keep showing a green "still
     running" from ten minutes ago. Redraw only the ride page, preserve the
     scroll position, and never interrupt an open card. */
  function refreshRide() {
    if (state.tab !== "ride") return;
    var sh = document.getElementById("sheet");
    var ssh = document.getElementById("shsheet");
    if ((sh && !sh.hidden) || (ssh && !ssh.hidden)) return;
    var pg = document.getElementById("page");
    var top = pg ? pg.scrollTop : 0;
    render();
    if (pg) pg.scrollTop = top;
  }

  function goTab(k) {
    state.tab = k;
    if (k === "practice") track("practice_open");
    if (k === "help") track("help_open");
    render(true);
    announce(t("nav." + k));
    var h1 = document.querySelector("#page h1");
    if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act"), v = el.getAttribute("data-v");
    if (act === "tab") { goTab(v); }
    else if (act === "lang") {
      state.lang = v;
      try { localStorage.setItem("slk_lang", v); } catch (err) {}
      render();
      announce(t("nav." + state.tab) + " \u00b7 " + v.toUpperCase());
    }
    else if (act === "fs") {
      state.fs = FS[(FS.indexOf(state.fs) + 1) % FS.length];
      try { localStorage.setItem("slk_fs", state.fs); } catch (err) {}
      applyFs();
    }
    else if (act === "goto") { goTab(v); }
    else if (act === "tick") {
      state.done[v] = !state.done[v];
      saveDone();
      render();
    }
    else if (act === "how") { state.online = !state.online; render(); }
    else if (act === "installx") {
      state.installX = true;
      try { localStorage.setItem("slk_installx", "1"); } catch (err) {}
      render();
    }
    else if (act === "apt") { state.airport = v; state.mode = ""; render(); }
    else if (act === "dest") { state.dest = v; state.addr = ""; state.addrDraft = ""; state.mode = ""; render(); }
    else if (act === "mode") { state.mode = v; render(); }
    else if (act === "addrgo") {
      var inp = document.getElementById("addrIn");
      if (inp) state.addr = inp.value.trim();
      state.addrDraft = state.addr;
      state.mode = "";
      render();
    }
    else if (act === "report") {
      state.fb.cat = "fact";
      state.fb.page = v || state.tab;
      goTab("help");
      var fc0 = document.getElementById("fbCard");
      if (fc0) {
        var msgEl = document.getElementById("fbMsg");
        if (msgEl) { try { msgEl.focus({ preventScroll: true }); } catch (e2) {} }
        fc0.scrollIntoView({ block: "center" });
      }
    }
    else if (act === "copyaddr") { copyText(v, t("ride.copied")); }
    else if (act === "problem") { openProblem(parseInt(v, 10)); }
    else if (act === "changelog") { openChangelog(); }
    else if (act === "share") { openShare(); }
    else if (act === "shareclose") { closeShare(); }
    else if (act === "sharecopy") { copyShare(); }
    else if (act === "sharenative") { nativeShare(); }
    else if (act === "sharecard") { makeShareCard(); }
    else if (act === "sheet") { openSheet(v); }
    else if (act === "sheetclose") { closeSheet(); }
    /* The traps sit at the very bottom of a long page: redrawing the whole
       tab to open one of them threw the reader back to the top and dumped
       keyboard focus on <body>. The accordion is self-contained, so flip it
       in place — scroll position and focus both survive. */
    else if (act === "trap") {
      var trapOpen = !state.openTrap[v];
      state.openTrap[v] = trapOpen;
      var acc = el.parentNode && el.parentNode.className.indexOf("acc") === 0 ? el.parentNode : null;
      if (acc) {
        acc.className = "acc" + (trapOpen ? " open" : "");
        el.setAttribute("aria-expanded", trapOpen ? "true" : "false");
        if (el.lastChild) el.lastChild.textContent = trapOpen ? "\u2212" : "+";
      } else {
        render();
      }
    }
    else if (act === "gate") { state.gate = !state.gate; render(); }
    else if (act === "toast") { toast(v); }
    else if (act === "fbcat") {
      state.fb.cat = v;
      var fc = document.getElementById("fbCard");
      if (fc) fc.innerHTML = renderFeedbackForm().replace(/^<section[^>]*>/, "").replace(/<\/section>$/, "");
    }
    else if (act === "fbsend") { if (!state.fb.busy) sendFeedback(el); }
    else if (act === "simPick") {
      var st = SIM[state.sim.i];
      var o = st.o[parseInt(v, 10)];
      if (o[2]) {
        state.sim.i++;
        state.sim.fb = "";
        if (state.sim.i >= SIM.length) { state.sim.done = true; track("practice_done"); }
      } else { state.sim.fb = SIMFB[state.sim.i] ? t(SIMFB[state.sim.i]) : ""; }
      var box = document.getElementById("simBox");
      if (box) box.innerHTML = renderSim();
    } else if (act === "simReset") {
      state.sim = { i: 0, fb: "", done: false };
      var b2 = document.getElementById("simBox");
      if (b2) b2.innerHTML = renderSim();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeSheet(); closeShare(); return; }
    if (e.key === "Enter" && e.target && e.target.id === "addrIn") {
      e.preventDefault();
      state.addr = e.target.value.trim();
      state.addrDraft = state.addr;
      state.mode = "";
      render();
      return;
    }
    /* .gate is a div role="button": native Enter/Space activation does not
       happen for a div, so forward it to the same click handler. */
    if ((e.key === "Enter" || e.key === " " || e.key === "Spacebar") &&
        e.target && e.target.getAttribute && e.target.getAttribute("data-act") === "gate") {
      e.preventDefault();
      e.target.click();
    }
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    var field = el && el.getAttribute ? el.getAttribute("data-fbfield") : null;
    if (field === "msg") {
      state.fb.msg = el.value;
      /* Update the counter in place. Re-rendering the form here would steal
         focus from the textarea, so only the number is touched. */
      var counter = document.getElementById("fbCount");
      if (counter) counter.textContent = el.value.length + " / " + FB_LIMITS.msg;
      return;
    }
    if (field === "contact") state.fb.contact = el.value;
    else if (field === "hp") state.fb.hp = el.value;
    /* Typing is only a draft. Committing is an explicit arrow/Enter action, so
       half-typed text cannot silently drop the chosen destination. */
    else if (el && el.getAttribute && el.getAttribute("data-field") === "addr") state.addrDraft = el.value;
  });

  setInterval(refreshRide, 60000);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
      return;
    }
    refreshRide();
    /* Browsers drop the wake lock when the tab goes background. Re-request it
       while a full-screen card is still up. */
    var sh = document.getElementById("sheet");
    if (sh && !sh.hidden) acquireWake();
  });

  function boot() {
    try {
      // 分语种二维码：?lang=ja/ko/en 优先（物料印刷直达对应语种），其次本地记忆，最后浏览器语言。
      var qlang = null;
      try {
        qlang = new URLSearchParams(location.search).get("lang");
      } catch (e) {}
      if (qlang && LANGS.indexOf(qlang) > -1) {
        state.lang = qlang;
        try { localStorage.setItem("slk_lang", qlang); } catch (err) {}
      } else {
        /* A stale or hand-typed value must never win: ?lang=e used to pass the
           old substring check and get persisted, leaving the UI keyless. */
        var saved = null;
        try { saved = localStorage.getItem("slk_lang"); } catch (err) {}
        if (saved && LANGS.indexOf(saved) > -1) state.lang = saved;
        else {
          try { localStorage.removeItem("slk_lang"); } catch (err) {}
          var n = (navigator.language || "en").toLowerCase();
          if (n.indexOf("ja") === 0) state.lang = "ja";
          else if (n.indexOf("ko") === 0) state.lang = "ko";
          else if (n.indexOf("zh") === 0) state.lang = "zh";
        }
      }
      var fs = localStorage.getItem("slk_fs");
      if (fs && FS.indexOf(fs) > -1) state.fs = fs;
      /* The checklist used to vanish on refresh — the north-star metric was
         impossible to reach because nothing ever wrote state.done. */
      var dn = localStorage.getItem("slk_done");
      if (dn) state.done = JSON.parse(dn) || {};
    } catch (err) {}
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {});
      });
    }
    window.addEventListener("online", function () { document.getElementById("sbOffline").hidden = true; });
    window.addEventListener("offline", function () { document.getElementById("sbOffline").hidden = false; });
    document.getElementById("sbOffline").hidden = navigator.onLine;
    applyFs();
    render();
  }
  boot();
})();
