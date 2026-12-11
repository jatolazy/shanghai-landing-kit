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
["js/i18n.js", "js/i18n.zh.js", "js/facts.js", "js/changelog.js", "js/config.js", "js/app.js", "sw.js"].forEach(function (f) {
  if (!fs.existsSync(f)) { ok("exists " + f, false); return; }
  try { new Function(read(f)); ok("syntax " + f, true); }
  catch (e) { ok("syntax " + f, false, e.message); }
});

/* Read the render layer once: later sections assert against it too. */
var app = read("js/app.js");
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

/* Chinese ships as an overlay (js/i18n.zh.js). A key that exists in i18n.js but
   not there silently falls back to English, which reads as a half-translated
   screen — so the key sets must match exactly, both directions. */
eval(read("js/i18n.zh.js"));
var Z = global.window.I18N_ZH || {};
var zKeys = Object.keys(Z);
ok("中文 overlay 键数一致 (" + zKeys.length + "/" + keys.length + ")",
  zKeys.length === keys.length && keys.every(function (k) { return Z[k]; }),
  "缺: " + keys.filter(function (k) { return !Z[k]; }).slice(0, 8).join(", "));
ok("中文 overlay 无多余键", zKeys.every(function (k) { return !!I[k]; }),
  zKeys.filter(function (k) { return !I[k]; }).slice(0, 8).join(", "));
ok("中文 overlay 无空值", zKeys.every(function (k) { return String(Z[k] || "").trim().length > 0; }));
/* A "Chinese" string with no CJK character at all means the entry was left as
   English (or is a brand name / number, which is fine). */
var zNoCjk = zKeys.filter(function (k) {
  return /[A-Za-z]{3,}/.test(Z[k]) && !/[\u4e00-\u9fa5]/.test(Z[k]) && isSentenceLike(Z[k]);
});
ok("中文 overlay 每条确有中文 (" + zNoCjk.length + " 条可疑)", zNoCjk.length === 0, zNoCjk.slice(0, 8).join(", "));
ok("中文选项在 LANGS 白名单里", /LANGS\s*=\s*\[[^\]]*"zh"[^\]]*\]/.test(app));
ok("中文走 t() 的 overlay 分支", /window\.I18N_ZH\[k\]/.test(app));

console.log("\n[3] 渲染层没有硬编码文案");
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
["index.html", "css/style.css", "js/facts.js", "js/i18n.js", "js/i18n.zh.js", "js/changelog.js", "js/config.js", "js/app.js", "manifest.json", "icons/icon.svg"].forEach(function (f) {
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
ok("build-seo 日期从 facts.js 派生", /CHECKED_ISO\s*=\s*F\.checkedISO/.test(seo) && /<lastmod>" \+ CHECKED_ISO \+/.test(seo));
ok("facts.js 持有唯一日期（checkedISO）", /var checkedISO\s*=\s*"\d{4}-\d{2}-\d{2}"/.test(read("js/facts.js")));
ok("i18n 日期文案从 FACTS 插值", /__F\.checkedLocal\.en/.test(read("js/i18n.js")) && /__Z\.zh/.test(read("js/i18n.zh.js")));
ok("模拟器选项英文为刻意保留（不误判为漏翻）", /SIM\b/.test(app) && /Metro Line 2/.test(app));

console.log("\n[10] v48 能力与安全回归（单一事实源 / CSP / SWR / 埋点 / 中文）");
/* -- 单一事实源：facts.js 权威，app.js 的兜底副本必须与它逐字等价 ---------- */
var FJ = require(path.resolve("js/facts.js"));
ok("app.js 从 window.FACTS 取值", /var F = window\.FACTS/.test(app));
var fareFb = (app.match(/var e = (\[\[[\d,\s\[\]]+\]\])/) || [])[1];
var fareOk = false;
try { fareOk = JSON.stringify(JSON.parse(fareFb)) === JSON.stringify(FJ.fareBands); } catch (e) {}
ok("app.js 票价兜底表 = facts.fareBands", fareOk, fareFb || "未找到兜底表");
var svcFb = (app.match(/pvg:\s*\{\s*metro:\s*\[([\d,\s]+)\]/) || [])[1];
ok("app.js 首末班兜底 = facts.svc.pvg.metro", svcFb && svcFb.replace(/\s/g, "") === FJ.svc.pvg.metro.join(","), svcFb || "未找到");
ok("facts 跨午夜窗口判定正确（left = b - t）", FJ.svcState([1380, 1770], 1400) !== "shut");
ok("facts.fare 边界：4km/23km/50km/60km",
  FJ.fare(4) === 3 && FJ.fare(23) === 7 && FJ.fare(50) === 10 && FJ.fare(60) === 11,
  [FJ.fare(4), FJ.fare(23), FJ.fare(50), FJ.fare(60)].join(","));
ok("facts 一日票/三日票 = 24/60", FJ.pass.day === 24 && FJ.pass.threeDay === 60);
ok("facts 磁浮 50/80/40、联络线 26", FJ.maglev.single === 50 && FJ.maglev.ret === 80 && FJ.maglev.withBoardingPass === 40 && FJ.link.fare === 26);

/* -- CSP：脚本只跑本地文件，不能有内联逃生口 ----------------------------- */
var csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || "";
ok("index.html 有 CSP", !!csp);
ok("CSP script-src 只放 self 且无 unsafe-inline",
  /script-src 'self'/.test(csp) && !/script-src[^;]*unsafe-inline/.test(csp));
ok("CSP 禁 object-src / 锁 base-uri", /object-src 'none'/.test(csp) && /base-uri 'self'/.test(csp));
ok("CSP connect-src 覆盖云写入端点", csp.indexOf("shanghai-landing-kit.app.workbuddy.host") > -1);
ok("CSP form-action 只放 self + formsubmit", /form-action 'self'/.test(csp) && csp.indexOf("formsubmit.co") > -1);

/* -- SWR：版本号即失效信号，绝不能 ignoreSearch 到旧内容 ------------------ */
var swrBody = (sw.match(/function staleWhileRevalidate[\s\S]*?\n\}/) || [""])[0];
ok("SWR 不做 ignoreSearch", swrBody.length > 0 && swrBody.indexOf("ignoreSearch") === -1);
ok("ASSETS 用带 ?v= 的 URL 预缓存", /function vp\(p\)/.test(sw) && /vp\("\.\/js\/app\.js"\)/.test(sw));
ok("中文包进预缓存列表", /vp\("\.\/js\/i18n\.zh\.js"\)/.test(sw));

/* -- 埋点：四个白名单事件，无 PII，失败静默 ------------------------------ */
ok("埋点写入 events 表", /from\("events"\)\.insert/.test(app));
[ "practice_open", "practice_done", "help_open", "sheet_open" ].forEach(function (ev) {
  ok("埋点事件 " + ev, app.indexOf('track("' + ev + '")') > -1);
});
ok("埋点只有白名单事件（track 调用 ≤5 处）", (app.match(/\btrack\("/g) || []).length <= 5);
ok("会话 ID 只存 sessionStorage", /sessionStorage\.getItem\("slk_sid"\)/.test(app));
ok("埋点不夹带留言/邮箱", !/from\("events"\)[\s\S]{0,140}(contact|message|\bmsg\b|email)/.test(app));
ok("埋点失败静默不打断用户", /from\("events"\)[\s\S]{0,200}\.catch\(function \(\) \{\}\)/.test(app));

/* -- 焦点与屏幕常亮 ------------------------------------------------------ */
ok("弹层把背景设 inert", /setAttribute\("inert"/.test(app));
ok("关闭弹层恢复原焦点", /modalReturnFocus/.test(app));
ok("指认卡/卡片打开时申请 Wake Lock", /acquireWake/.test(app) && /wakeLock/.test(app));
ok("Wake Lock 失败只提示一次", /sheet\.wakeHint/.test(app) && /releaseWake/.test(app));

/* -- F 系列功能 ---------------------------------------------------------- */
ok("目的地卡可复制中文地址", /data-act="copyaddr"/.test(app) && /function copyText/.test(app));
ok("目的地卡给高德深链，不虚构出口号", /uri\.amap\.com\/search/.test(app));
ok("指认式诊断卡（PROBLEMS + openProblem）", /var PROBLEMS = \[/.test(app) && /function openProblem/.test(app));
ok("问题卡带 24×24 图标（PBICON）", /PBICON/.test(app));
ok("联网专屏三段（Wi-Fi/eSIM/SIM）", /netblock/.test(app) && /net\.wifiB/.test(app) && /net\.esimB/.test(app) && /net\.simB/.test(app));
ok("分享卡 canvas 1080", /makeShareCard/.test(app) && /1080/.test(app));
ok("更新记录页接 changelog.js", fs.existsSync("js/changelog.js") && /window\.CHANGELOG/.test(read("js/changelog.js")));
ok("页脚纠错入口预填事实类并带来源页", /data-act="report"/.test(app) && /state\.fb\.cat = "fact"/.test(app));
ok("反馈蜜罐 + 60 秒冷却", /hp-field/.test(app) && /fb\.cooldown/.test(app));
ok("暗色照片降亮度", /\.ph img\s*\{[^}]*brightness\(\.84\)/.test(css));
ok("版本号一条命令可升（bump.js）", fs.existsSync("scripts/bump.js") && /var CACHE/.test(read("scripts/bump.js")));
ok("纯函数单测存在", fs.existsSync("tests/pure.test.js"));
ok("中文只做界面，不进 sitemap", !/\/zh\//.test(read("sitemap.xml")));

/* -- v51 路线事实表：结构、合理性与文案回归 ------------------------------ */
var PLACE_IDS = ["psq", "njr", "bund", "ljz", "yuyuan", "xtd", "jat", "xjh", "dsn", "hqr", "shr", "zjh"];
var routeGaps = [];
["pvg", "sha"].forEach(function (apt) {
  PLACE_IDS.forEach(function (id) {
    var r = FJ.route(apt, id);
    if (!r || !(r.min > 0) || !(r.km > 0) || !r.first) routeGaps.push(apt + "/" + id);
  });
});
ok("路线事实覆盖 12 目的地 × 2 机场 (24 组)", routeGaps.length === 0, routeGaps.join(", "));
ok("虹桥→豫园/新天地是 10 号线直达，不绕人民广场",
  FJ.route("sha", "yuyuan").first === "10" && !FJ.route("sha", "yuyuan").via &&
  FJ.route("sha", "xtd").first === "10" && !FJ.route("sha", "xtd").via);
ok("浦东→豫园/新天地仍在南京东路换 10 号线",
  FJ.route("pvg", "yuyuan").via.ln === "10" && FJ.route("pvg", "xtd").via.ln === "10");
ok("虹桥→虹桥火车站只有 2 公里、个位数分钟",
  FJ.route("sha", "hqr").km === 2 && FJ.route("sha", "hqr").min < 15);
ok("浦东→虹桥火车站不再被算成 69 分钟", FJ.route("pvg", "hqr").min > 70);
ok("迪士尼按实际路线计价，不再用 30 公里", FJ.route("pvg", "dsn").km >= 70);
["hqr", "zjh", "dsn"].forEach(function (id) {
  ok("磁浮不推荐给 " + id + "（终点在龙阳路）", FJ.route("pvg", id).maglev === false);
});
ok("机场联络线只在虹桥站/度假区出现",
  !!FJ.route("pvg", "hqr").link && !!FJ.route("pvg", "dsn").link && !!FJ.route("sha", "dsn").link &&
  !FJ.route("sha", "hqr").link && !FJ.route("pvg", "psq").link);
ok("机场联络线到虹桥站明写二次购票", FJ.route("pvg", "hqr").link.price === "¥26 + ¥3");
ok("出租车按里程：虹桥 2 公里不是 30 分钟 ¥80",
  FJ.taxiEstimate("sha", 2).min < 20 && FJ.taxiEstimate("sha", 2).high < 40);
ok("夜间窗口用跨午夜写法 [1380,330]", FJ.svc.pvg.night[0] === 1380 && FJ.svc.pvg.night[1] === 330);
ok("虹桥地铁窗口不再是 22:31 的 10 号线单线时刻",
  FJ.svc.sha.metro[1] >= 1400 && FJ.hhmm(FJ.svc.sha.metro[1]).length === 5);

/* 同类路线（同机场、同首段、同样换乘次数）用时应随里程单调不减 */
var monoBad = [];
["pvg", "sha"].forEach(function (apt) {
  ["2", "10"].forEach(function (line) {
    var group = PLACE_IDS.filter(function (id) {
      var r = FJ.route(apt, id);
      return r.first === line && !r.via && !r.link;
    }).sort(function (a, b) { return FJ.route(apt, a).km - FJ.route(apt, b).km; });
    for (var i = 1; i < group.length; i++) {
      if (FJ.route(apt, group[i]).min < FJ.route(apt, group[i - 1]).min) monoBad.push(apt + " " + group[i]);
    }
  });
});
ok("同类路线时间随里程单调（不出现越远越快）", monoBad.length === 0, monoBad.join(", "));

/* 模板占位符与渲染接线 */
ok("双换乘模板带 {st2}/{ln2}", ["{a}", "{st}", "{ln}", "{st2}", "{ln2}"].every(function (t) {
  return I["ride.via2"].en.indexOf(t) > -1 && (Z["ride.via2"] || "").indexOf(t) > -1;
}));
ok("t() 逐个替换五个占位符", /s\.replace\("\{st2\}", vars\.st2\)/.test(app));
ok("卡片渲染传入占位变量", /t\(o\.meta, o\.metaVars\)/.test(app));
ok("推荐按 mode 而非文案 key 比较", /o\.rec = o\.mode === recMode/.test(app));
ok("机场联络线可用时优先推荐", /var recMode = linkOpen \? "link"/.test(app));
ok("服务行与模式按钮按目的地取线路名", /svcRow\(metroLabel\(rt\)/.test(app) && /: metroLabel\(rt\)/.test(app));

/* A4/A5/A9：出发方向文案不许再教浦东乘客在广兰路下车 */
ok("浦东出发文案不再说广兰路要下车",
  !/get off there|get off and wait|降りて同じ|내려서/.test(I["w.m4s"].en + I["ride.platPvg"].en) &&
  !/就在那儿下车|在那里下车|下车等下一班/.test(Z["w.m4s"] + Z["ride.platPvg"]));
ok("虹桥方向卡写出具体终点站", /浦东1号2号航站楼/.test(Z["ride.platSha"]) && /新江湾城/.test(Z["ride.platSha"]));
ok("深夜横幅分机场两版", /ride\.nightPvg/.test(app) && /ride\.nightSha/.test(app));
ok("磁浮优惠写明两种渠道，不删交通卡", /transport card/i.test(I["w.g2s"].en) && /交通卡/.test(Z["w.g2s"]));
ok("2 号线颜色改成绿色", /green/.test(I["sim.h1"].en) && /绿/.test(Z["sim.h1"]));
ok("模拟器补韩国语且去掉售票机没有的模式",
  /\\ud55c\\uad6d\\uc5b4/.test(app) && !/\["Maglev", "sim\.h2"/.test(app));
ok("更新记录区分事实与程序改动", /kind: "fact"/.test(read("js/changelog.js")) && /log\.facts/.test(app));

/* A11/A12/C1-C5 */
ok("首末班状态每分钟刷新且回到前台重算", /setInterval\(refreshRide, 60000\)/.test(app) && /visibilitychange/.test(app));
ok("Wake Lock 回前台重申请", /if \(sh && !sh\.hidden\) acquireWake\(\)/.test(app));
ok("地址输入是草稿，显式提交才生效", /state\.addrDraft = el\.value/.test(app) && /getAttribute\("data-field"\) === "addr"/.test(app));
ok("清单按钮的可访问名带步骤名", /t\("home\.tick"\) \+ " · " \+ t\(s\.k\)/.test(app));
ok("分享卡对中日文按字符折行", /var cjk = /.test(app) && /units = cjk \? s\.split\(""\)/.test(app));
ok("未知域名不打印别人的二维码", /return "";\n  \}/.test(app) && /qrSrc\(\) \?/.test(app));
ok("maskable 图标有独立安全区文件", fs.existsSync("icons/icon-512-maskable.png") && /icon-512-maskable\.png/.test(read("manifest.json")));

/* -- 滚动位置：只有换 tab 才回顶 ------------------------------------------ */
var trapBranch = (app.match(/act === "trap"\)\s*\{[\s\S]{0,600}?\n    \}/) || [""])[0];
ok("render() 默认保留滚动位置，需显式 resetTop", /function render\(resetTop\)/.test(app) && /var keep = resetTop \|\| !pg \? 0 : pg\.scrollTop/.test(app));
ok("只有 goTab 会要求回到顶部", /render\(true\)/.test(app) && (app.match(/render\(true\)/g) || []).length === 1);
ok("四个坑原地展开，不整页重绘", trapBranch.length > 0 && trapBranch.indexOf("render()") === trapBranch.lastIndexOf("render()") && /acc\.className = "acc"/.test(trapBranch) && /aria-expanded/.test(trapBranch));

console.log("\n" + (fail === 0 ? "全部通过" : "有失败项") + ": " + pass + " passed, " + fail + " failed, " + warn + " warning");
process.exit(fail ? 1 : 0);
