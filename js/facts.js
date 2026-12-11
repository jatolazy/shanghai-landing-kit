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

  /* Service windows, minutes after midnight (Asia/Shanghai), with the
     midnight-crossing night window. See the Sources block in the app. */
  var svc = {
    pvg: { metro: [360, 1350], maglev: [422, 1302], link: [360, 1320], night: [1380, 1770] },
    sha: { metro: [330, 1351], link: [345, 1320] }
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
    nightBus: nightBus,
    binding: binding,
    hotline: hotline,
    svc: svc,
    hhmm: hhmm,
    svcState: svcState,
    shMinutes: shMinutes
  };
});
