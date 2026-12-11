#!/usr/bin/env node
/*
 * 上海落地通 · 提交前验证套件
 * 用法: node scripts/validate.js [项目目录]
 * 退出码 0 = 全部通过；1 = 有失败项
 */
"use strict";
var fs = require("fs");
var path = require("path");

var DIR = process.argv[2];
if (!DIR) {
  /* In-repo copy: scripts/ is one level below root; the Skill copy lives four
     levels up in ../../../../shanghai-landing-kit. Accept either layout so the
     two copies stay byte-identical and can be synced with a single cp. */
  var guesses = [path.resolve(__dirname, ".."), path.resolve(__dirname, "../../../../shanghai-landing-kit")];
  DIR = guesses.filter(function (g) { return fs.existsSync(path.join(g, "index.html")); })[0] || process.cwd();
}
process.chdir(DIR);

var pass = 0, fail = 0, warn = 0;
function ok(name, cond, detail) {
  if (cond) { pass++; console.log("  PASS  " + name); }
  else { fail++; console.log("  FAIL  " + name + (detail ? "  <-- " + detail : "")); }
}
function warnIf(name, cond, detail) {
  if (!cond) { warn++; console.log("  WARN  " + name + (detail ? "  <-- " + detail : "")); }
}
function read(f) { return fs.readFileSync(f, "utf8"); }

console.log("项目目录: " + DIR + "\n");

console.log("[1] 语法");
["js/i18n.js", "js/config.js", "js/app.js", "sw.js"].forEach(function (f) {
  if (!fs.existsSync(f)) { ok("exists " + f, false); return; }
  try { new Function(read(f)); ok("syntax " + f, true); }
  catch (e) { ok("syntax " + f, false, e.message); }
});

console.log("\n[2] i18n 完整性");
global.window = {};
eval(read("js/i18n.js"));
var I = global.window.I18N || {};
var keys = Object.keys(I);
ok("i18n 有内容 (" + keys.length + " keys)", keys.length > 100);
var missing = keys.filter(function (k) { return !I[k] || !I[k].en || !I[k].ja || !I[k].ko; });
ok("每条 key 三语齐全", missing.length === 0, missing.slice(0, 10).join(", "));
// 品牌名 / 电话 / 全大写专有名词天然三语相同，只检查"像句子"的条目
function isSentenceLike(s) {
  if (!s) return false;
  var toks = s.match(/[A-Za-z]+/g) || [];
  if (!toks.length) return false;
  return toks.some(function (t) { return /^[a-z]/.test(t); });
}
var jaBad = keys.filter(function (k) { return I[k] && isSentenceLike(I[k].en) && I[k].ja === I[k].en; });
ok("日语不是英文复制 (" + jaBad.length + " 条相同)", jaBad.length === 0, jaBad.slice(0, 8).join(", "));
var koBad = keys.filter(function (k) { return I[k] && isSentenceLike(I[k].en) && I[k].ko === I[k].en; });
ok("韩语不是英文复制 (" + koBad.length + " 条相同)", koBad.length === 0, koBad.slice(0, 8).join(", "));

console.log("\n[3] 渲染层没有硬编码文案");
var app = read("js/app.js");
var refs = [];
var re = /\bt\(\s*"([^"]+)"\s*\)/g, m;
while ((m = re.exec(app))) refs.push(m[1]);
var unknown = refs.filter(function (k, i) { return refs.indexOf(k) === i && !I[k]; });
ok("所有 t(\"key\") 都在 i18n 里 (" + refs.length + " 处引用)", unknown.length === 0, unknown.join(", "));
var inlineText = [];
var re2 = />([^<>{}]{10,}?)</g;
while ((m = re2.exec(app))) {
  var s = m[1];
  if (/['"\n\r]/.test(s)) continue;
  s = s.trim();
  if (/[A-Za-z]{2,}[\s\S]*[A-Za-z]{2,}/.test(s) && !/^[\s\d.,:;\/·\-–—%()]+$/.test(s) && !/^https?:/.test(s)) inlineText.push(s);
}
ok("渲染字符串里无裸英文句子", inlineText.length === 0, inlineText.slice(0, 5).join(" | "));
ok("PHRASES 只存中文（小字走 t()）", !/This card will not open the gate/.test(app));

console.log("\n[4] Service Worker");
var sw = read("sw.js");
var vm = sw.match(/var CACHE\s*=\s*"([^"]+)"/);
ok("有 CACHE 版本号 (" + (vm ? vm[1] : "无") + ")", !!vm);
ok("CACHE 版本在 v30 以上", vm && parseInt(vm[1].replace(/\D/g, ""), 10) >= 30, vm ? vm[1] : "");
ok("cache-first 兜底 index.html", /caches\.match\(\s*["']\.\/index\.html["']/.test(sw));
ok("关键文件走 network-first", /networkFirst|isLiveConfig|isLive/.test(sw));
["index.html", "css/style.css", "js/i18n.js", "js/config.js", "js/app.js", "manifest.json", "icons/icon.svg"].forEach(function (f) {
  ok("ASSETS 含 " + f, sw.indexOf(f) > -1);
});

console.log("\n[5] 云服务接入");
var cfg = (function () {
  global.window = {};
  eval(read("js/config.js"));
  return global.window.SLK_CONFIG || {};
})();
/* 兜底目标改成 FormSubmit 的 invisible-email token（随机串），
   不再要求配置里放明文邮箱。允许为空 = 只依赖云端写入。 */
ok("有反馈兜底目标（token 或 legacyEmail）",
  !!((cfg.feedbackToken && cfg.feedbackToken.length >= 16) || (cfg.legacyEmail && cfg.legacyEmail.indexOf("@") > 0)),
  cfg.feedbackToken ? "token " + cfg.feedbackToken.slice(0, 8) + "..." : "(仅云端写入)");
ok("有 repoUrl", !!cfg.repoUrl, cfg.repoUrl);
ok("有 cloud.endpoint", !!(cfg.cloud && cfg.cloud.endpoint));
ok("有 cloud.publishableKey", !!(cfg.cloud && cfg.cloud.publishableKey), cfg.cloud && (cfg.cloud.publishableKey || "").slice(0, 12) + "...");
ok("endpoint 未硬编码在 app.js", app.indexOf("https://shanghai-landing-kit.app.workbuddy.host") === -1);
ok("app.js 调用 createWorkBuddyCloud", app.indexOf("createWorkBuddyCloud") > -1);
ok("写入 feedback 表", /from\(\s*["']feedback["']\s*\)\s*\.insert/.test(app));
ok("邮箱兜底通道存在", app.indexOf("emailFallback") > -1);
ok("不向前端写 owner_id", app.indexOf("owner_id") === -1);

console.log("\n[6] HTML 引用");
var html = read("index.html");
ok("引用本地 vendor SDK", html.indexOf("vendor/workbuddy-cloud-sdk.js") > -1);
ok("未引用 jsDelivr 的云 SDK", !/jsdelivr[^"']*workbuddy-cloud-sdk/.test(html));
// 铁律第 3 条：任何第三方脚本都必须 vendor 到本地，严禁外部 CDN。
// 之前只查云 SDK，导致 analytics 等其它 jsDelivr 脚本漏检（真实事故）。
var extScript = [];
var reExt = /<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi;
while ((m = reExt.exec(html))) {
  var s = m[1];
  if (/^https?:\/\//i.test(s) || /^\/\//.test(s)) extScript.push(s);
}
ok("index.html 无外部 CDN 脚本（须 vendor 到本地）", extScript.length === 0, extScript.join(", "));
ok("config.js 在 app.js 之前", html.indexOf("js/config.js") < html.indexOf("js/app.js"));
ok("vendor SDK 文件存在 (" + (fs.existsSync("vendor/workbuddy-cloud-sdk.js") ? Math.round(fs.statSync("vendor/workbuddy-cloud-sdk.js").size / 1024) + "KB" : "缺失") + ")", fs.existsSync("vendor/workbuddy-cloud-sdk.js"));
var srcs = [];
var re3 = /(?:src|href)="([^"#:]+)"/g;
while ((m = re3.exec(html))) srcs.push(m[1]);
srcs = srcs.filter(function (s, i) { return srcs.indexOf(s) === i && !/^https?:/.test(s) && !/^manifest/.test(s); });
/* Strip ?v=NN before touching the disk: cache-busting query strings are part of
   the release, not part of the filename. */
var brokenFiles = srcs.filter(function (s) { return !fs.existsSync(s.replace(/^\.\//, "").replace(/\?.*$/, "")); });
ok("index.html 引用的本地文件都存在 (" + srcs.length + " 个)", brokenFiles.length === 0, brokenFiles.join(", "));

/* The ?v= on local scripts must equal the CACHE version, or a release ships new
   code that the service worker still serves from the previous cache. */
var swSrc = fs.readFileSync("sw.js", "utf8");
var cacheVer = (swSrc.match(/slk-v(\d+)/) || [])[1];
var vTags = [], m4, re4 = /\?v=(\d+)/g;
while ((m4 = re4.exec(html))) vTags.push(m4[1]);
ok("index.html 的 ?v= 与 sw.js CACHE 版本一致 (v" + cacheVer + ")",
  vTags.length > 0 && vTags.every(function (v) { return v === cacheVer; }),
  "发现: v" + vTags.join(", v"));

console.log("\n[7] 反馈表单结构");
["fb.cardT", "fb.msgT", "fb.send", "fb.ok", "fb.fail", "fb.empty", "fb.offline"].forEach(function (k) {
  ok("i18n 有 " + k, !!I[k]);
});
ok("输入值回填 state（重绘不丢字）", html.indexOf("data-fbfield") > -1 || app.indexOf("data-fbfield") > -1);

console.log("\n[8] 输入与 URL 校验（安全审计回归）");
/* 回归：?lang= 曾用子串判断，"en ja ko".indexOf("e") 为真，坏值被写进
   localStorage 后语言永久失效。必须走白名单数组。 */
ok("?lang= 走白名单数组校验", /LANGS\s*=\s*\[[^\]]*"en"[^\]]*"ja"[^\]]*"ko"[^\]]*\]/.test(app));
ok("?lang= 不再用子串判断", app.indexOf('"en ja ko".indexOf') === -1);
ok("localStorage 里的 lang 也校验", /LANGS\.indexOf\(saved\)/.test(app));
/* esc() 必须转单引号，否则将来出现单引号属性即被利用 */
ok("esc() 转义单引号", /&#39;/.test(app));
/* 外部链接必须过滤 scheme，防 javascript: */
ok("href 走 safeUrl 过滤", /safeUrl\(l\[0\]\)/.test(app) && /safeUrl\(c\[0\]\)/.test(app));
ok("safeUrl 只放行 http(s)", /function safeUrl/.test(app) && /\^https\?:/.test(app));
/* 反馈输入上限 */
ok("反馈输入有 maxlength", /maxlength="' \+ FB_LIMITS\.msg/.test(app) && /maxlength="' \+ FB_LIMITS\.contact/.test(app));
ok("提交前二次截断", /clamp\(\(f\.msg \|\| ""\)\.trim\(\), FB_LIMITS\.msg\)/.test(app));
/* 计数器必须随输入实时更新，否则用户以为没打进去 */
ok("字数计数随输入更新", /id="fbCount"/.test(app) && /getElementById\("fbCount"\)/.test(app));
/* SW 门禁/故障回退 */
ok("SW 对 403/5xx 回退缓存", /status !== 403/.test(fs.readFileSync("sw.js", "utf8")));
ok("SW 只缓存同源响应", /sameOrigin/.test(fs.readFileSync("sw.js", "utf8")));
/* 隐私措辞不能再说绝对化的 "No tracking."（托管方和 FormSubmit 仍记 IP/UA）。
   只查整句，不查 "no tracking cookies" 这类准确表述。 */
ok("隐私文案不再写绝对化的 No tracking", I["fb.privacy"] && !/no tracking\s*\./i.test(I["fb.privacy"].en));
ok("隐私文案补了服务方日志说明", !!I["fb.privacy2"]);

/* 反馈邮箱不得以明文出现在任何前端文件里：FormSubmit 的 invisible-email
   token 就是为此设计的，明文邮箱会被爬虫直接抓走。 */
var cfgSrc = fs.readFileSync("js/config.js", "utf8");
var emailHits = [];
["js/config.js", "js/app.js", "index.html", "sw.js"].forEach(function (f) {
  var body = fs.readFileSync(f, "utf8");
  (body.match(/[A-Za-z0-9._%+-]+@(?:qq|163|gmail|outlook|hotmail|126)\.com/gi) || []).forEach(function (m) {
    emailHits.push(f + ": " + m);
  });
});
ok("前端无明文邮箱地址", emailHits.length === 0, emailHits.join(" | "));
ok("反馈兜底走 FormSubmit token", /feedbackToken:\s*"[a-f0-9]{16,}"/.test(cfgSrc) || /feedbackToken:\s*""/.test(cfgSrc));

console.log("\n[9] 离线 / 暗色 / 无障碍回归（2026-12-11 dsh 优化审查）");
/* P0-1: index.html requests scripts with ?v=NN while ASSETS are precached plain.
   Without ignoreSearch a cold offline start misses the cache and blanks the page. */
ok("SW fromCache 用 ignoreSearch 匹配带 ?v= 的请求", /caches\.match\(req,\s*\{\s*ignoreSearch:\s*true/.test(sw));
ok("SW cache-first 也忽略 query", /caches\.match\(e\.request,\s*\{\s*ignoreSearch:\s*true/.test(sw));
/* P0-2: a stalled airport Wi-Fi must not hold respondWith() forever. */
ok("SW networkFirst 有超时回退", /NET_TIMEOUT/.test(sw) && /withTimeout\(fetch\(e\.request\)/.test(sw));
ok("SW 超时后回退缓存", /!res\)\s*return fromCache/.test(sw));
/* P0-3: every foreground sitting on a solid fill must use the flipping token,
   otherwise dark mode renders white-on-near-white (toast = 1.09:1). */
var css = read("css/style.css");
ok("CSS 定义 --on-solid 亮色令牌", /--on-solid:\s*#fff/.test(css));
ok("CSS 暗色翻转 --on-solid", /prefers-color-scheme:\s*dark[\s\S]*--on-solid:\s*#12161F/i.test(css));
/* Strip comments first so documentation like "color:#fff sitting on..." does
   not trip the assertion. */
var cssCode = css.replace(/\/\*[\s\S]*?\*\//g, "");
ok("CSS 没有残留的硬编码 color:#fff", !/color:\s*#fff\b/i.test(cssCode));
ok("CSS 没有残留的硬编码 fill:#fff", !/fill:\s*#fff\b/i.test(cssCode));
/* Reverse cards must open the full-screen card, not a 3.2s toast that vanishes
   before a staff member can read the Chinese line. */
ok("反向卡片走 sheet 全屏卡", /data-act="sheet" data-v="' \+ k/.test(app) && /REV_CN/.test(app));
ok("sheet 支持 r1..r4 反向卡内容", /REV_CN\[v\]/.test(app));
/* P2 a11y */
ok("闸机 div 支持 Enter/Space 键盘触发", /data-act"\)\s*===\s*"gate"/.test(app) && /Spacebar/.test(app));
ok("手风琴有 aria-expanded", /aria-expanded="' \+\s*\(!!open\)/.test(app));
ok("手风琴有 aria-controls", /aria-controls="trapb'/.test(app));
ok("只有一个 main landmark", (html.match(/<main\b/g) || []).length === 1 && !/role="main"/.test(html));
ok("CSS 声明 color-scheme 明暗", /color-scheme:\s*light/.test(css) && /color-scheme:\s*dark/.test(css));
ok("来源外链有触控 padding", /\.srcs\s+a\s*\{[^}]*padding-block:\s*\.35rem/.test(css));
/* 自检进仓库 + 日期单一来源 */
ok("仓库内有 scripts/validate.js", fs.existsSync("scripts/validate.js"));
ok("仓库内有 CI workflow", fs.existsSync(".github/workflows/ci.yml"));
var seo = read("scripts/build-seo.js");
ok("build-seo 日期单一来源（CHECKED_ISO）", /CHECKED_ISO\s*=\s*"\d{4}-\d{2}-\d{2}"/.test(seo) && /<lastmod>" \+ CHECKED_ISO \+/.test(seo));
ok("模拟器选项英文为刻意保留（不误判为漏翻）", /SIM\b/.test(app) && /Metro Line 2/.test(app));

console.log("\n" + (fail === 0 ? "全部通过" : "有失败项") + ": " + pass + " passed, " + fail + " failed, " + warn + " warning");
process.exit(fail ? 1 : 0);
