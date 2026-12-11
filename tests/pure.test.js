/* Pure-function tests — zero dependencies, runs on node --test.
 *
 * These are the "compute it wrong and people get misled" functions: fares,
 * last-train windows and the clock. validate.js asserts structure; these
 * assert behaviour. Both run in CI.
 */
"use strict";
var test = require("node:test");
var assert = require("node:assert/strict");
var F = require("../js/facts.js");

test("fare: band boundaries (effective 1 Dec 2026)", function () {
  assert.equal(F.fare(0), 3);
  assert.equal(F.fare(4), 3);
  assert.equal(F.fare(4.1), 4);
  assert.equal(F.fare(8), 4);
  assert.equal(F.fare(12), 5);
  assert.equal(F.fare(16), 6);
  assert.equal(F.fare(23), 7);
  assert.equal(F.fare(30), 8);
  assert.equal(F.fare(40), 9);
  assert.equal(F.fare(50), 10);
});

test("fare: 38 km resolves to ¥9 (the practice ticket)", function () {
  assert.equal(F.fare(38), 9);
});

test("fare: beyond 50 km adds ¥1 per 15 km, rounded up", function () {
  assert.equal(F.fare(50), 10);
  assert.equal(F.fare(51), 11);       // ceil(1/15) = 1
  assert.equal(F.fare(65), 11);       // ceil(15/15) = 1
  assert.equal(F.fare(65.1), 12);     // ceil(15.1/15) = 2
  assert.equal(F.fare(80), 12);       // ceil(30/15) = 2
  assert.equal(F.fare(95), 13);       // ceil(45/15) = 3
  assert.equal(F.fare(58), 11);       // Hongqiao Railway from Pudong
});

test("svcState: open / closing / shut", function () {
  var w = [360, 1350]; // 06:00–22:30
  assert.equal(F.svcState(w, 600), "open");
  assert.equal(F.svcState(w, 1350), "closing");   // exactly at last train
  assert.equal(F.svcState(w, 1305), "closing");   // 45 min left
  assert.equal(F.svcState(w, 1304), "open");      // 46 min left
  assert.equal(F.svcState(w, 359), "shut");       // before opening
  assert.equal(F.svcState(w, 1351), "shut");      // after closing
});

test("svcState: window crossing midnight (23:00–05:30, b stored mod 1440)", function () {
  var night = [1380, 330]; // 23:00 -> 05:30 next day (b = 05:30 = 330)
  assert.equal(F.svcState(night, 1400), "open");    // 23:20
  assert.equal(F.svcState(night, 100), "open");     // 01:40
  assert.equal(F.svcState(night, 300), "closing");  // 05:00, 30 min left
  assert.equal(F.svcState(night, 285), "closing");  // 04:45, 45 min left
  assert.equal(F.svcState(night, 284), "open");     // 04:44, 46 min left
  assert.equal(F.svcState(night, 1439), "open");    // 23:59
  assert.equal(F.svcState(night, 600), "shut");     // 10:00
  assert.equal(F.svcState(night, 1380), "open");     // 23:00 exactly
});

test("svcState: missing window is shut", function () {
  assert.equal(F.svcState(null, 600), "shut");
  assert.equal(F.svcState(undefined, 600), "shut");
});

test("hhmm: formats minutes after midnight, wraps past 24h", function () {
  assert.equal(F.hhmm(0), "00:00");
  assert.equal(F.hhmm(360), "06:00");
  assert.equal(F.hhmm(1350), "22:30");
  assert.equal(F.hhmm(1302), "21:42");   // maglev last from Pudong
  assert.equal(F.hhmm(1440), "00:00");
  assert.equal(F.hhmm(1770), "05:30");   // night bus end
});

test("shMinutes: Asia/Shanghai conversion, independent of host TZ", function () {
  // 2026-12-10 00:30 UTC == 08:30 Shanghai == 510 min
  assert.equal(F.shMinutes(new Date("2026-12-10T00:30:00Z")), 510);
  // 2026-12-10 14:00 UTC == 22:00 Shanghai == 1320 min
  assert.equal(F.shMinutes(new Date("2026-12-10T14:00:00Z")), 1320);
});

test("facts: checked date and pass prices are single-valued", function () {
  assert.equal(F.checkedISO, "2026-12-10");
  assert.equal(F.pass.day, 24);
  assert.equal(F.pass.threeDay, 60);
  assert.equal(F.maglev.single, 50);
  assert.equal(F.maglev.withBoardingPass, 40);
});
