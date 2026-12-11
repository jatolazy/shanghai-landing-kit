#!/usr/bin/env node
/* One-command version bump.
 *
 * Release rule (the single highest-frequency failure source in this project):
 * sw.js CACHE and every ?v= in index.html must move together. Doing it by hand
 * has drifted before. This script reads the current CACHE, increments it and
 * rewrites all three spots atomically. validate.js then asserts they match.
 *
 * Usage: node scripts/bump.js          -> vNN to vNN+1
 *        node scripts/bump.js 50       -> jump to exactly v50
 *        node scripts/bump.js --dry-run
 */
"use strict";
var fs = require("fs");
var path = require("path");

var ROOT = path.resolve(__dirname, "..");
var swPath = path.join(ROOT, "sw.js");
var htmlPath = path.join(ROOT, "index.html");
var args = process.argv.slice(2);
var dry = args.indexOf("--dry-run") > -1;
var explicit = args.filter(function (a) { return /^\d+$/.test(a); })[0];

var sw = fs.readFileSync(swPath, "utf8");
var html = fs.readFileSync(htmlPath, "utf8");
var m = sw.match(/var CACHE\s*=\s*"slk-v(\d+)"/);
if (!m) { console.error("bump: cannot find CACHE version in sw.js"); process.exit(1); }
var cur = parseInt(m[1], 10);
var next = explicit ? parseInt(explicit, 10) : cur + 1;
if (next <= cur) { console.error("bump: target v" + next + " must be > current v" + cur); process.exit(1); }

var swNew = sw.replace(/var CACHE\s*=\s*"slk-v\d+"/, 'var CACHE = "slk-v' + next + '"');
var tagCount = (html.match(/\?v=\d+/g) || []).length;
var htmlNew = html.replace(/\?v=\d+/g, "?v=" + next);
if (tagCount === 0) { console.error("bump: no ?v= tags found in index.html"); process.exit(1); }

if (dry) {
  console.log("dry-run: v" + cur + " -> v" + next + " (" + tagCount + " ?v= tags)");
  process.exit(0);
}
fs.writeFileSync(swPath, swNew);
fs.writeFileSync(htmlPath, htmlNew);
console.log("bumped: sw.js CACHE + " + tagCount + " index.html tags -> v" + next);
