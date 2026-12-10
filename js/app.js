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

  var AIRPORTS = [
    { id: "pvg", name: "Pudong T1/T2" },
    { id: "sha", name: "Hongqiao T1/T2" }
  ];
  var DESTS = [
    { id: "psq", en: "People's Square", pvg: 38, sha: 14 },
    { id: "njr", en: "East Nanjing Rd", pvg: 39, sha: 16 },
    { id: "ljz", en: "Lujiazui", pvg: 33, sha: 20 },
    { id: "dsn", en: "Disney Resort", pvg: 30, sha: 32 },
    { id: "hqr", en: "Hongqiao Railway", pvg: 58, sha: 2 },
    { id: "wsq", en: "Wusongkou Cruise", pvg: 48, sha: 28 }
  ];

  var SIM = [
    { q: "sim.s1", h: "sim.s1h", o: [["English", "", 1], ["\u65e5\u672c\u8a9e", "", 1], ["\u4e2d\u6587", "", 1]] },
    { q: "sim.s2", h: "sim.s2h", o: [["Metro Line 2", "the blue line, direct", 1], ["Maglev", "Longyang Road only", 0], ["Airport Link", "to Hongqiao, other way", 0]] },
    { q: "sim.s3", h: "sim.s3h", o: [["People's Square", "\u4eba\u6c11\u5e7f\u573a", 1], ["East Nanjing Road", "one stop short", 0], ["Lujiazui", "across the river", 0], ["Hongqiao Railway", "other direction", 0]] },
    { q: "sim.s4", h: "sim.s4h", o: [["1 ticket", "", 1], ["2 tickets", "buy them together", 1]] },
    { q: "sim.s5", h: "sim.s5h", o: [["Cash", "notes, change given", 1], ["Scan QR code", "Alipay or WeChat", 1], ["Tap my bank card", "the card is for the gate, not this machine", 0]] }
  ];
  var SIMFB = { 1: "sim.fb1", 2: "sim.fb2", 4: "sim.fb4" };

  var FS = ["md", "lg", "xl"];

  var state = {
    lang: "en",
    tab: "home",
    fs: "md",
    done: {},
    airport: "pvg",
    dest: "psq",
    openTrap: {},
    online: false,
    sim: { i: 0, fb: "", done: false },
    gate: false,
    fb: { cat: "bug", msg: "", contact: "", busy: false }
  };

  function t(k) {
    var e = window.I18N[k];
    if (!e) return k;
    return e[state.lang] || e.en;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function fare(km) {
    var e = [[4, 3], [8, 4], [12, 5], [16, 6], [23, 7], [30, 8], [40, 9], [50, 10]];
    for (var i = 0; i < e.length; i++) if (km <= e[i][0]) return e[i][1];
    return 10 + Math.ceil((km - 50) / 15);
  }
  function trust() {
    return '<p class="foot">' + esc(t("trust.a")) + "<br>" + esc(t("trust.b")) + "</p>";
  }
  function facts() {
    return '<p class="foot">' + esc(t("home.facts")) + "</p>" + trust();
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
  function figure(p, panels) {
    return '<div class="figblock"><p class="figtitle">' + esc(t(p + "T")) +
      '</p><p class="figsub">' + esc(t(p + "S")) + "</p>" +
      '<div class="figrow" tabindex="0">' + panels.join("") + "</div></div>";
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
    ]);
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
      ["home.s1", "home.s1s", "online"],
      ["home.s2", "home.s2s", "goto:pay"],
      ["home.s3", "home.s3s", "goto:ride"]
    ];
    var h = '<p class="kicker">' + esc(t("home.kicker")) + "</p>" +
      "<h1>" + esc(t("home.title")) + "</h1>" +
      '<p class="sub">' + esc(t("home.sub")) + "</p>" +
      '<div style="margin:1.1rem 0 .5rem">';
    steps.forEach(function (s, i) {
      var on = state.done["s" + i];
      var act = s[2].indexOf("goto:") === 0 ? "goto" : s[2];
      var val = s[2].indexOf("goto:") === 0 ? s[2].slice(5) : "s" + i;
      h += '<button class="check' + (on ? " on" : "") + '" data-act="' + act + '" data-v="' + val + '">' +
        '<span class="num">' + (on ? "&#10003;" : i + 1) + "</span>" +
        '<span><span class="t">' + esc(t(s[0])) + '</span><span class="s">' + esc(t(s[1])) + "</span></span>" +
        '<span class="go">&#8250;</span></button>';
      if (i === 0 && state.online) {
        h += '<div class="card flat" style="margin:.5rem 0 .25rem">' +
          '<ol class="steps" style="margin:0"><li>' + esc(t("on.a")) + "</li><li>" + esc(t("on.b")) +
          "</li><li>" + esc(t("on.c")) + "</li></ol></div>";
      }
    });
    h += "</div>";
    h += '<div class="card brand"><p class="card-t">' + esc(t("home.pt")) + "</p>" +
      '<p class="card-s">' + esc(t("home.ps")) + "</p>" +
      '<button class="btn primary block" style="margin-top:.7rem" data-act="goto" data-v="practice">' + esc(t("home.pb")) + "</button></div>";
    return h + facts();
  }

  function rideOptions() {
    var d = DESTS.filter(function (x) { return x.id === state.dest; })[0];
    var km = state.airport === "pvg" ? d.pvg : d.sha;
    var f = fare(km);
    var list = [];
    if (state.airport === "pvg") {
      list.push({ k: "ride.line2", ic: "metro", time: 60 + Math.round(km * 0.16), price: "\u00a5" + f, meta: "ride.m2" });
      list.push({ k: "ride.maglev", ic: "maglev", time: 40, price: "\u00a550", meta: "ride.mm" });
      list.push({ k: "ride.link", ic: "link", time: 40, price: "\u00a526", meta: "ride.ml" });
      list.push({ k: "ride.taxi", ic: "taxi", time: 55, price: "\u00a5150\u2013300", meta: "ride.mt" });
    } else {
      list.push({ k: "ride.line2", ic: "metro", time: 20 + Math.round(km * 0.8), price: "\u00a5" + f, meta: "ride.m2" });
      list.push({ k: "ride.taxi", ic: "taxi", time: 30, price: "\u00a580\u2013150", meta: "ride.mt" });
    }
    var recKey = (state.airport === "pvg" && state.dest === "hqr") ? "ride.link" : "ride.line2";
    list.forEach(function (o) { o.rec = o.k === recKey; });
    list.sort(function (a, b) { return (b.rec ? 1 : 0) - (a.rec ? 1 : 0); });
    return list;
  }

  function renderRide() {
    var h = "<h1>" + esc(t("ride.title")) + "</h1>";
    h += '<p class="sub" style="margin-bottom:.4rem">' + esc(t("ride.from")) + '</p><div class="seg">';
    AIRPORTS.forEach(function (a) {
      h += '<button data-act="apt" data-v="' + a.id + '" class="' + (state.airport === a.id ? "on" : "") + '">' + esc(a.name) + "</button>";
    });
    h += "</div>";
    h += '<p class="sub" style="margin-bottom:.4rem">' + esc(t("ride.to")) + '</p><div class="seg">';
    DESTS.forEach(function (d) {
      h += '<button data-act="dest" data-v="' + d.id + '" class="' + (state.dest === d.id ? "on" : "") + '">' + esc(d.en) + "</button>";
    });
    h += "</div>";

    rideOptions().forEach(function (o) {
      h += '<div class="opt' + (o.rec ? " rec" : "") + '">' +
        '<span class="oi">' + svg(SM[o.ic], "100%", 1.5) + "</span>" +
        '<div class="body"><div class="row"><span class="nm">' + esc(t(o.k)) +
        (o.rec ? '<span class="tag">' + esc(t("ride.rec")) + "</span>" : "") + "</span>" +
        '<span class="pr">' + esc(o.price) + "</span></div>" +
        '<p class="meta">' + o.time + " " + esc(t("ride.min")) + " \u00b7 " + esc(t(o.meta)) + "</p></div></div>";
    });

    h += '<h2 style="margin-top:1.2rem">' + esc(t("ride.taps")) + "</h2>";
    var acts = [["ride.a1", "ride.a1s"], ["ride.a2", "ride.a2s"], ["ride.a3", "ride.a3s"]];
    acts.forEach(function (a, i) {
      h += '<button class="check" data-act="goto" data-v="practice"><span class="num">' + (i + 1) + "</span>" +
        '<span><span class="t">' + esc(t(a[0])) + '</span><span class="s">' + esc(t(a[1])) + "</span></span>" +
        '<span class="go">&#8250;</span></button>';
    });

    h += figMachine();

    h += tip("belt", "ride.secT", "ride.secB");
    h += tip("exit", "ride.exitT", "ride.exitB");
    if (state.airport === "pvg") h += tip("maglev", "ride.magT", "ride.magB");

    h += '<h2 style="margin-top:1.2rem">' + esc(t("ride.traps")) + "</h2>";
    ["1", "2", "3", "4"].forEach(function (n) {
      var open = state.openTrap[n];
      h += '<div class="acc' + (open ? " open" : "") + '"><button data-act="trap" data-v="' + n + '"><span class="dot"></span><span>' +
        esc(t("tr" + n + "t")) + '</span><span style="margin-left:auto;color:var(--text-secondary)">' + (open ? "\u2212" : "+") + "</span></button>" +
        '<div class="body">' + esc(t("tr" + n + "b")) + "</div></div>";
    });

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
      "<li>" + esc(t("pay.c3")) + "</li></ol></div>";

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
      "<li>" + esc(t("pay.k2")) + "</li></ol></div>";

    h += '<div class="band plain">' + esc(t("pay.novideo")) + "</div>";

    h += '<div class="band bad"><strong>' + esc(t("pay.failT")) + "</strong><br>" + esc(t("pay.failB")) + "</div>";

    h += '<h2 style="margin-top:1.3rem">' + esc(t("pay.fixT")) + '</h2><p class="sub">' + esc(t("pay.fixS")) + "</p>";
    [["pay.f1", "pay.f1s"], ["pay.f2", "pay.f2s"], ["pay.f3", "pay.f3s"], ["pay.f4", "pay.f4s"]].forEach(function (f, i) {
      h += fixRow(i + 1, f[0], f[1]);
    });

    return h + facts();
  }

  function renderSim() {
    var s = state.sim;
    var h = '<div class="sim"><div class="prog">';
    for (var i = 0; i < SIM.length; i++) h += (i < s.i || s.done) ? "\u25cf" : "\u25cb";
    h += "</div>";
    if (s.done) {
      h += '<p class="q">Done \u00b7 \u00a5' + fare(38) + '</p><p class="h">People\'s Square \u00b7 single \u00b7 1 person</p>' +
        '<div class="ticket"><p style="margin:0;font-size:.8rem">Ticket \u00b7 People\'s Square</p>' +
        '<p class="amt">\u00a5' + fare(38) + "</p>" +
        '<p style="margin:.2rem 0 0;font-size:.72rem;color:var(--text-secondary)">' + esc(t("home.facts")) + "</p></div>" +
        '<div class="band ok" style="margin:.6rem 0 0">' + esc(t("practice.doneB")) + "</div>" +
        '<button class="btn block" style="margin-top:.6rem" data-act="simReset">' + esc(t("practice.again")) + "</button>";
      return h + "</div>";
    }
    var st = SIM[s.i];
    h += '<p class="q">' + esc(t(st.q)) + '</p><p class="h">' + esc(t(st.h)) + '</p><div class="o">';
    st.o.forEach(function (o, idx) {
      h += '<button data-act="simPick" data-v="' + idx + '"><span class="l">' + esc(o[0]) + "</span>" +
        (o[1] ? '<span class="s">' + esc(o[1]) + "</span>" : "") + "</button>";
    });
    h += '</div><div class="fb">' + esc(s.fb) + "</div></div>";
    return h;
  }

  function renderPractice() {
    var h = "<h1>" + esc(t("practice.title")) + '</h1><p class="sub">' + esc(t("practice.sub")) + "</p>";
    h += '<div id="simBox" style="margin:.9rem 0 1.2rem">' + renderSim() + "</div>";
    h += "<h2>" + esc(t("practice.gateT")) + '</h2><p class="sub">' + esc(t("practice.gateS")) + "</p>";
    h += '<div class="gate' + (state.gate ? " tapped" : "") + '" data-act="gate" role="button" tabindex="0" aria-pressed="' + state.gate + '">' +
      '<svg viewBox="0 0 300 130" aria-hidden="true">' +
      '<rect x="34" y="26" width="18" height="82" rx="7" fill="var(--border-subtle)"/>' +
      '<rect x="248" y="26" width="18" height="82" rx="7" fill="var(--border-subtle)"/>' +
      '<circle class="reader" cx="50" cy="66" r="13" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<path class="lane" d="M92 66 H226" stroke-width="2" stroke-dasharray="7 7" fill="none"/>' +
      '<path d="M212 58l12 8-12 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".35"/>' +
      '<text class="open" x="158" y="46" text-anchor="middle">OPEN</text>' +
      '<text x="50" y="106" text-anchor="middle" font-size="11" fill="var(--text-secondary)">TAP</text>' +
      "</svg></div>" +
      '<p class="cap">' + esc(state.gate ? t("practice.outCap") : t("practice.tapCap")) + "</p>";
    return h + facts();
  }

  var PHRASES = [
    "\u5237\u4e0d\u5f00\u8fd9\u5f20\u5361",
    "\u6211\u8981\u5145\u503c 50 \u5143",
    "\u6211\u5750\u8fc7\u7ad9\u4e86",
    "\u6211\u8981\u4e70\u4e00\u5f20\u53bb\u4eba\u6c11\u5e7f\u573a\u7684\u5355\u7a0b\u7968",
    "\u8fd9\u53f0\u673a\u5668\u4e0d\u6536\u6211\u7684\u5361"
  ];

  var FB_CATS = ["bug", "fact", "idea", "other"];

  function renderFeedbackForm() {
    var f = state.fb;
    var cfg = window.SLK_CONFIG || {};
    var h = '<section class="card" id="fbCard" aria-labelledby="fbTitle">' +
      '<p class="card-t" id="fbTitle">' + esc(t("fb.cardT")) + "</p>" +
      '<p class="card-s">' + esc(t("fb.cardS")) + "</p>" +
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
      '<textarea id="fbMsg" data-fbfield="msg" placeholder="' + esc(t("fb.msgPh")) + '">' + esc(f.msg) + "</textarea></div>" +
      '<div class="fld"><label for="fbMail">' + esc(t("fb.contactT")) +
      ' <span class="hint">' + esc(t("fb.contactPh")) + "</span></label>" +
      '<input type="email" id="fbMail" data-fbfield="contact" autocomplete="email" inputmode="email" value="' + esc(f.contact) + '"></div>' +
      '<button class="btn primary block" data-act="fbsend"' + (f.busy ? " disabled" : "") + ">" +
      esc(f.busy ? t("fb.sending") : t("fb.send")) + "</button>" +
      '<p class="fbnote">' + esc(t("fb.privacy")) + "</p>";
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

  /* Fallback: forward by email if the cloud write fails. */
  function emailFallback(row, done) {
    var cfg = window.SLK_CONFIG || {};
    var email = cfg.feedbackEmail || "";
    if (!email || email.indexOf("@") < 0 || email.indexOf("YOUR_EMAIL") === 0) { done(false); return; }
    var payload = {
      _subject: "SLK feedback \u00b7 " + row.type + " \u00b7 " + row.language,
      _replyto: row.contact || "noreply@example.com",
      type: row.type, message: row.message, language: row.language, page: row.page
    };
    fetch("https://formsubmit.co/ajax/" + email, {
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
    if (!navigator.onLine) { toast(t("fb.offline")); return; }
    var msg = (f.msg || "").trim();
    if (!msg) { toast(t("fb.empty")); return; }
    f.busy = true;
    var card = document.getElementById("fbCard");
    if (card) card.innerHTML = renderFeedbackForm().replace(/^<section[^>]*>/, "").replace(/<\/section>$/, "");

    var row = { type: f.cat, message: msg, language: state.lang, page: state.tab };
    if (f.contact) row.contact = f.contact;

    var done = function (ok) {
      if (ok) {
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
    var h = "<h1>" + esc(t("help.title")) + '</h1><p class="sub">' + esc(t("help.sub")) + "</p>";
    PHRASES.forEach(function (cn, i) {
      h += '<div class="staff' + (i === 0 ? " big" : "") + '"><p class="cn">' + esc(cn) + '</p><p class="en">' + esc(t("help.p" + (i + 1))) + "</p></div>";
    });
    h += '<h2 style="margin-top:1.3rem">' + esc(t("help.revT")) + '</h2><p class="sub">' + esc(t("help.revS")) + "</p>";
    h += '<div class="rev" style="margin-top:.6rem">';
    ["r1", "r2", "r3", "r4"].forEach(function (k, i) {
      h += '<button class="item" data-act="toast" data-v="' + esc(t("help." + k)) + '">' +
        '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        BIG[["window", "machine", "gate", "topup"][i]] + "</svg><span>" + esc(t("help." + k)) + "</span></button>";
    });
    h += "</div>";
    h += '<div style="margin-top:1.1rem"><div class="hot"><span class="k">' + esc(t("help.hotK")) + '</span><span class="v">' + esc(t("help.hotV")) + '</span></div>' +
      '<div class="hot"><span class="k">' + esc(t("help.cenK")) + '</span><span class="v">' + esc(t("help.cenV")) + "</span></div></div>";
    h += '<div style="margin-top:1.5rem">' + renderFeedbackForm() + "</div>";
    return h + facts();
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, 1600);
  }

  function applyFs() {
    document.documentElement.setAttribute("data-fs", state.fs);
    var b = document.getElementById("fsBtn");
    if (b) {
      b.textContent = state.fs === "md" ? "Aa" : state.fs === "lg" ? "Aa+" : "Aa++";
      b.setAttribute("aria-label", "Text size: " + state.fs);
    }
  }

  function render() {
    var map = { home: renderHome, ride: renderRide, pay: renderPay, practice: renderPractice, help: renderHelp };
    var pg = document.getElementById("page");
    pg.innerHTML = map[state.tab]();
    var nb = document.getElementById("tabbar");
    nb.innerHTML = TABS.map(function (k) {
      return '<button class="tab' + (state.tab === k ? " on" : "") + '" data-act="tab" data-v="' + k + '">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        ICON[k] + "</svg><span>" + esc(t("nav." + k)) + "</span></button>";
    }).join("");
    var lb = document.getElementById("langBar");
    lb.innerHTML = [["en", "English"], ["ja", "\u65e5\u672c\u8a9e"], ["ko", "\ud55c\uad6d\uc5b4"]].map(function (l) {
      return '<button class="langchip' + (state.lang === l[0] ? " on" : "") + '" data-act="lang" data-v="' + l[0] + '" lang="' + l[0] + '">' + l[1] + "</button>";
    }).join("");
    if (pg) pg.scrollTop = 0;
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act"), v = el.getAttribute("data-v");
    if (act === "tab") { state.tab = v; render(); }
    else if (act === "lang") { state.lang = v; try { localStorage.setItem("slk_lang", v); } catch (err) {} render(); }
    else if (act === "fs") {
      state.fs = FS[(FS.indexOf(state.fs) + 1) % FS.length];
      try { localStorage.setItem("slk_fs", state.fs); } catch (err) {}
      applyFs();
    }
    else if (act === "goto") { state.tab = v; render(); }
    else if (act === "check") { state.done[v] = !state.done[v]; render(); }
    else if (act === "online") { state.online = !state.online; render(); }
    else if (act === "apt") { state.airport = v; render(); }
    else if (act === "dest") { state.dest = v; render(); }
    else if (act === "trap") { state.openTrap[v] = !state.openTrap[v]; render(); }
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
        if (state.sim.i >= SIM.length) { state.sim.done = true; }
      } else { state.sim.fb = SIMFB[state.sim.i] ? t(SIMFB[state.sim.i]) : ""; }
      var box = document.getElementById("simBox");
      if (box) box.innerHTML = renderSim();
    } else if (act === "simReset") {
      state.sim = { i: 0, fb: "", done: false };
      var b2 = document.getElementById("simBox");
      if (b2) b2.innerHTML = renderSim();
    }
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    var field = el && el.getAttribute ? el.getAttribute("data-fbfield") : null;
    if (field === "msg") state.fb.msg = el.value;
    else if (field === "contact") state.fb.contact = el.value;
  });

  function boot() {
    try {
      // 分语种二维码：?lang=ja/ko/en 优先（物料印刷直达对应语种），其次本地记忆，最后浏览器语言。
      var qlang = null;
      try {
        qlang = new URLSearchParams(location.search).get("lang");
      } catch (e) {}
      if (qlang && "en ja ko".indexOf(qlang) > -1) {
        state.lang = qlang;
        try { localStorage.setItem("slk_lang", qlang); } catch (err) {}
      } else {
        var saved = localStorage.getItem("slk_lang");
        if (saved) state.lang = saved;
        else {
          var n = (navigator.language || "en").toLowerCase();
          if (n.indexOf("ja") === 0) state.lang = "ja";
          else if (n.indexOf("ko") === 0) state.lang = "ko";
        }
      }
      var fs = localStorage.getItem("slk_fs");
      if (fs && FS.indexOf(fs) > -1) state.fs = fs;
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
