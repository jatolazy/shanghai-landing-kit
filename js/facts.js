/* Shanghai Landing Kit — single source of truth for mutable facts.
 * ------------------------------------------------------------------
 * Everything a price change, a timetable change or a re-check of the date
 * needs to touch lives here, exactly once. The browser gets window.FACTS;
 * Node (build-seo.js, tests) gets module.exports. No build step.
 *
 * Rule for contributors: if a number can appear in more than one language or
 * in the static SEO pages, it MUST come from this file. i18n.js concatenates
 * these values at load time; build-seo.js requires them at build time.
 */
(function (root, factory) {
  var facts = factory();
  if (typeof module === "object" && module.exports) module.exports = facts;
  if (root) root.FACTS = facts;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this), function () {
  "use strict";

  /* Date the fares/hours below were verified. Change once; every language,
     the sitemap <lastmod> and the README footnote derive from this. */
  var checkedISO = "2026-12-10";
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  var cd = new Date(checkedISO + "T00:00:00Z");
  var checkedLocal = {
    en: cd.getUTCDate() + " " + MONTHS[cd.getUTCMonth()] + " " + cd.getUTCFullYear(),
    ja: cd.getUTCFullYear() + "年" + (cd.getUTCMonth() + 1) + "月" + cd.getUTCDate() + "日",
    ko: cd.getUTCFullYear() + "년 " + (cd.getUTCMonth() + 1) + "월 " + cd.getUTCDate() + "일",
    zh: cd.getUTCFullYear() + "年" + (cd.getUTCMonth() + 1) + "月" + cd.getUTCDate() + "日"
  };

  /* Metro fare table, effective 1 Dec 2026. [upper bound km, fare ¥].
     Beyond the last band: ¥10 + ¥1 per additional 15 km (ceil). */
  var fareBands = [[4, 3], [8, 4], [12, 5], [16, 6], [23, 7], [30, 8], [40, 9], [50, 10]];
  var fareBeyond = { base: 10, afterKm: 50, perKm: 15, step: 1 };
  function fare(km) {
    for (var i = 0; i < fareBands.length; i++) if (km <= fareBands[i][0]) return fareBands[i][1];
    return fareBeyond.base + Math.ceil((km - fareBeyond.afterKm) / fareBeyond.perKm) * fareBeyond.step;
  }

  /* Passes, single fares and promos that are quoted as prose in i18n and SEO. */
  var pass = { day: 24, threeDay: 60 };
  var maglev = { single: 50, ret: 80, withBoardingPass: 40, lastFromPudong: "21:42", lastFromLongyang: "21:40" };
  var link = { fare: 26, minutes: 40 };
  var taxi = { pudong: [150, 300], hongqiao: [80, 150] };
  var nightBus = { name: "守航夜宵线", from: "23:00", to: "05:30", low: 16, high: 34 };
  var binding = { rate: 3, threshold: 200 };
  var hotline = "6437 0000";

  /* Route facts for every (airport, destination) pair — 12 x 2.
     `min` is a typical door-to-platform estimate including the wait and the
     interchange walk, not a promise. `km` is the distance actually travelled
     and drives the fare: Disney is far longer than its map distance because
     Line 2 + Line 16 + Line 11 is a long way round. `first` is the line you
     board at the airport; `via`/`via2` are the real interchanges.
     `maglev: false` means the maglev overshoots the stop (it ends at Longyang
     Road, so it is useless for Zhangjiang and Hongqiao). `link` is only set
     where the Airport Link genuinely gets you closer than the metro. */
  var routes = {
    pvg: {
      psq:    { min: 60, km: 38, first: "2", maglevMin: 40 },
      njr:    { min: 62, km: 39, first: "2", maglevMin: 43 },
      bund:   { min: 62, km: 39, first: "2", maglevMin: 43 },
      ljz:    { min: 52, km: 33, first: "2", maglevMin: 35 },
      yuyuan: { min: 72, km: 41, first: "2", maglevMin: 58, via: { zh: "南京东路", en: "East Nanjing Road", ln: "10" } },
      xtd:    { min: 74, km: 44, first: "2", maglevMin: 58, via: { zh: "南京东路", en: "East Nanjing Road", ln: "10" } },
      jat:    { min: 70, km: 45, first: "2", maglevMin: 55 },
      xjh:    { min: 78, km: 48, first: "2", maglevMin: 62, via: { zh: "人民广场", en: "People's Square", ln: "1" } },
      dsn:    { min: 100, km: 78, first: "2", maglevMin: 65, via: { zh: "龙阳路", en: "Longyang Road", ln: "16" },
                via2: { zh: "罗山路", en: "Luoshan Road", ln: "11" }, maglev: false,
                link: { min: 18, price: "\u00a54+", note: "ride.linkDsn" } },
      hqr:    { min: 85, km: 58, first: "2", maglev: false,
                link: { min: 52, price: "\u00a526 + \u00a53", note: "ride.linkHqr" } },
      shr:    { min: 78, km: 50, first: "2", maglevMin: 62, via: { zh: "人民广场", en: "People's Square", ln: "1" } },
      zjh:    { min: 40, km: 25, first: "2", maglev: false }
    },
    sha: {
      /* T2 has Line 2 and Line 10. Line 10 reaches Yu Garden and Xintiandi
         directly — making those two go via East Nanjing Road told people to
         ride into town and come back. */
      psq:    { min: 35, km: 14, first: "2" },
      njr:    { min: 38, km: 16, first: "2" },
      bund:   { min: 40, km: 16, first: "2" },
      ljz:    { min: 43, km: 20, first: "2" },
      yuyuan: { min: 42, km: 17, first: "10" },
      xtd:    { min: 36, km: 15, first: "10" },
      jat:    { min: 25, km: 10, first: "2" },
      xjh:    { min: 50, km: 10, first: "2", via: { zh: "人民广场", en: "People's Square", ln: "1" } },
      dsn:    { min: 85, km: 80, first: "2", via: { zh: "龙阳路", en: "Longyang Road", ln: "16" },
                via2: { zh: "罗山路", en: "Luoshan Road", ln: "11" }, maglev: false,
                link: { min: 55, price: "\u00a526", note: "ride.linkDsnSha" } },
      hqr:    { min: 8, km: 2, first: "2" },
      shr:    { min: 55, km: 14, first: "2", via: { zh: "人民广场", en: "People's Square", ln: "1" } },
      zjh:    { min: 62, km: 30, first: "2" }
    }
  };
  function route(apt, id) { return routes[apt] && routes[apt][id]; }
  /* Estimates by road distance, so a two-kilometre hop to Hongqiao station is
     no longer quoted as a 30-minute, ¥80 taxi. */
  function taxiEstimate(apt, km) {
    if (apt === "sha") return {
      min: 8 + Math.round(km * 1.1),
      low: Math.max(16, Math.round(14 + (km - 3) * 2.6)),
      high: Math.max(24, Math.round(20 + (km - 3) * 3.6))
    };
    return { min: 12 + Math.round(km * 1.1), low: Math.round(60 + km * 2.5), high: Math.round(80 + km * 3.5) };
  }

  /* Service windows, minutes after midnight (Asia/Shanghai), with the
     midnight-crossing night window. See the Sources block in the app. */
  var svc = {
    pvg: { metro: [360, 1350], maglev: [422, 1302], link: [360, 1320], night: [1380, 330] },
    sha: { metro: [326, 1438], link: [345, 1320] }
  };

  /* Pure helpers used both by the app and by the unit tests. */
  function hhmm(mins) {
    var m = ((mins % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), r = m % 60;
    return (h < 10 ? "0" : "") + h + ":" + (r < 10 ? "0" : "") + r;
  }
  function svcState(w, now) {
    if (!w) return "shut";
    var a = w[0], b = w[1], t = now;
    var crosses = b <= a;
    var inside = crosses ? (t >= a || t <= b) : (t >= a && t <= b);
    if (!inside) return "shut";
    /* For a window past midnight, a time before midnight still has to reach
       b tomorrow (b + 1440 - t), but a time after midnight only has until b
       today (b - t). The old code used b + 1440 - t in both halves. */
    var left = crosses ? (t >= a ? b + 1440 - t : b - t) : (b - t);
    return left <= 45 ? "closing" : "open";
  }
  function shMinutes(at) {
    var d = at == null ? new Date() : at;
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(d);
      var h = 0, m = 0;
      parts.forEach(function (p) {
        if (p.type === "hour") h = parseInt(p.value, 10) % 24;
        if (p.type === "minute") m = parseInt(p.value, 10);
      });
      return h * 60 + m;
    } catch (e) {
      return d.getHours() * 60 + d.getMinutes();
    }
  }

  return {
    checkedISO: checkedISO,
    checkedLocal: checkedLocal,
    fareBands: fareBands,
    fareBeyond: fareBeyond,
    fare: fare,
    pass: pass,
    maglev: maglev,
    link: link,
    taxi: taxi,
    taxiEstimate: taxiEstimate,
    routes: routes,
    route: route,
    nightBus: nightBus,
    binding: binding,
    hotline: hotline,
    svc: svc,
    hhmm: hhmm,
    svcState: svcState,
    shMinutes: shMinutes
  };
});
