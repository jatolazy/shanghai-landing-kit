#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
上海落地通 · 分发物料生成器
------------------------------------------------------------------
一键重出印刷/展示物料，避免手工画卡与 App 内文案脱节。

产出（全部落在 distribution/ 下）：
  a6-card.html         A6 双面卡：正面二维码，背面三句中文（给工作人员看）
  qr-sheets.html       A6 分语种立牌：英/日/韩 各一页，扫码直达对应语种
  qr/qr-*.svg          二维码源文件（auto/en/ja/ko）

运行：
  python3 distribution/build-cards.py

约束：
  - 三句中文与其译文必须与 js/i18n.js 的 help.p1 / help.p5 / help.p2 完全一致。
  - 二维码内容 = 线上地址 + ?sharecode=<LIVE_SHARE_CODE> [+ &lang=xx]。
  - 改价/改文案后重跑本脚本即可，不要手改 HTML。
"""

import os
import re
import qrcode
import qrcode.image.svg as svg

HERE = os.path.dirname(os.path.abspath(__file__))
QR_DIR = os.path.join(HERE, "qr")
os.makedirs(QR_DIR, exist_ok=True)

# ---- 硬事实（改线上地址或分享码时只改这里）----
BASE = "https://shanghai-landing-kit.app.workbuddy.host"
SHARE_CODE = "OYZOTSFAPQ"
DISPLAY_URL = BASE.replace("https://", "") + "/?sharecode=" + SHARE_CODE

BRAND = "#1D4ED8"
INK = "#12161F"
SUB = "#5A6270"

# ---- 背面三句中文（与 i18n help.p1/p5/p2 完全一致）----
PHRASES = [
    {
        "cn": "刷不开这张卡",
        "en": "This card will not open the gate",
        "ja": "このカードで改札が開きません",
        "ko": "이 카드로 개찰구가 열리지 않습니다",
    },
    {
        "cn": "这台机器不收我的卡",
        "en": "This machine will not take my card",
        "ja": "この券売機はカードを受け付けません",
        "ko": "이 발매기가 카드를 받지 않습니다",
    },
    {
        "cn": "我要充值 50 元",
        "en": "I want to top up 50 yuan",
        "ja": "50元チャージしたいです",
        "ko": "50위안 충전하고 싶습니다",
    },
]

LANGS = [
    ("auto", "Scan", "扫码", "免费离线指南 · Free offline guide"),
    ("en",   "English",  "Scan to open in English",  "Connect · Pay · Ride the metro"),
    ("ja",   "日本語",    "スキャンして日本語で開く",   "通信・支払い・地下鉄"),
    ("ko",   "한국어",    "스캔하여 한국어로 열기",     "연결 · 결제 · 지하철"),
]


def make_qr(name, url):
    """生成 SVG 二维码并返回去掉 width/height 的 <svg …> 片段（便于 CSS 缩放）。"""
    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=20,
        border=2,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(image_factory=svg.SvgPathImage)
    path = os.path.join(QR_DIR, name + ".svg")
    img.save(path)
    with open(path, "r", encoding="utf-8") as f:
        s = f.read()
    # 去掉 xml 声明与固定 mm 尺寸，保留 viewBox，交由 CSS 控制大小
    s = re.sub(r"<\?xml[^>]*\?>\s*", "", s)
    s = re.sub(r'(width|height)="[^"]*"', "", s, count=2)
    s = s.replace("<svg ", '<svg preserveAspectRatio="xMidYMid meet" ', 1)
    return s


def build_qrs():
    variants = {
        "qr-auto": BASE + "/?sharecode=" + SHARE_CODE,
        "qr-en":   BASE + "/?sharecode=" + SHARE_CODE + "&lang=en",
        "qr-ja":   BASE + "/?sharecode=" + SHARE_CODE + "&lang=ja",
        "qr-ko":   BASE + "/?sharecode=" + SHARE_CODE + "&lang=ko",
    }
    out = {}
    for name, url in variants.items():
        out[name] = make_qr(name, url)
        print("QR:", name, "->", url)
    return out


CSS = """
:root{--brand:%s;--ink:%s;--sub:%s}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#e9edf3;font-family:-apple-system,"Helvetica Neue","PingFang SC","Hiragino Sans","Malgun Gothic",Arial,sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:105mm;height:148mm;background:#fff;position:relative;margin:8mm auto;overflow:hidden;display:flex;flex-direction:column}
@page{size:105mm 148mm;margin:0}
@media print{body{background:#fff}.page{margin:0;break-after:page;break-inside:avoid}}
.bar{height:9mm;background:var(--brand)}
.wrap{padding:9mm 9mm 0;flex:1;display:flex;flex-direction:column;align-items:center;text-align:center}
.dot{width:6mm;height:6mm;border-radius:2mm;background:var(--brand);display:flex;align-items:center;justify-content:center;margin-bottom:4mm}
.dot svg{width:4mm;height:4mm;stroke:#fff;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.h1{font-size:6.2mm;font-weight:800;letter-spacing:-.2px;line-height:1.15}
.sub{font-size:3mm;color:var(--sub);margin-top:2mm;line-height:1.4}
.qr{margin:7mm 0 5mm;width:64mm;height:64mm}
.qr svg{width:100%%;height:100%%;display:block}
.scan{font-size:3.4mm;font-weight:700;color:var(--brand);letter-spacing:.5px}
.url{font-size:2.4mm;color:var(--sub);margin-top:auto;padding:0 6mm 7mm;word-break:break-all;font-family:ui-monospace,Menlo,monospace}
/* 背面 */
.head{font-size:7mm;font-weight:800;text-align:center;margin-top:2mm}
.head .en{display:block;font-size:3mm;font-weight:600;color:var(--sub);margin-top:1.5mm;letter-spacing:.3px}
.rows{display:flex;flex-direction:column;gap:4mm;margin-top:8mm;flex:1}
.row{border:0.6mm solid #dfe4ec;border-radius:3mm;padding:4mm 5mm}
.row .cn{font-size:7.5mm;font-weight:800;line-height:1.2;letter-spacing:.3px}
.row .tr{font-size:2.7mm;color:var(--sub);margin-top:1.5mm;line-height:1.35}
.foot{font-size:2.4mm;color:var(--sub);text-align:center;padding:0 6mm 7mm;line-height:1.5}
.tag{display:inline-block;background:var(--brand);color:#fff;font-size:2.4mm;font-weight:700;padding:1mm 2.5mm;border-radius:99px;letter-spacing:.5px}
"""


def page_front(qr_svg, tag, title, subtitle):
    return f"""
<section class="page">
  <div class="bar"></div>
  <div class="wrap">
    <div class="dot"><svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="14" rx="3"/><path d="M8 20l1-3M16 20l-1-3"/></svg></div>
    <div class="h1">{title}</div>
    <div class="sub">{subtitle}</div>
    <div class="qr">{qr_svg}</div>
    <div class="scan">{tag}</div>
  </div>
  <div class="url">{DISPLAY_URL}</div>
</section>"""


def page_back():
    rows = ""
    for p in PHRASES:
        rows += f"""
    <div class="row">
      <div class="cn">{p['cn']}</div>
      <div class="tr">EN · {p['en']}<br>日本語 · {p['ja']}<br>한국어 · {p['ko']}</div>
    </div>"""
    return f"""
<section class="page">
  <div class="bar"></div>
  <div class="wrap" style="align-items:stretch;text-align:left">
    <div class="head">请给工作人员看<span class="en">SHOW THIS TO A STAFF MEMBER</span></div>
    <div class="rows">{rows}</div>
  </div>
  <div class="foot">Shanghai Landing · 上海落地通<br>{DISPLAY_URL}</div>
</section>"""


def build_html(qrs):
    css = CSS % (BRAND, INK, SUB)
    # ---- A6 双面卡（英文版 + 背面中文）----
    front = page_front(qrs["qr-auto"], "SCAN · 扫码 · スキャン · 스캔",
                       "Shanghai Landing", "Get connected · Pay · Ride the metro")
    a6 = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>上海落地通 · A6 双面卡</title>
<style>{css}</style></head>
<body>
{front}
{page_back()}
</body></html>"""
    with open(os.path.join(HERE, "a6-card.html"), "w", encoding="utf-8") as f:
        f.write(a6)
    print("WROTE a6-card.html (2 x A6)")

    # ---- 分语种立牌：英/日/韩 各一页 ----
    sheets = ""
    for code, title, subtitle, sub2 in LANGS:
        if code == "auto":
            continue
        sheets += page_front(qrs["qr-" + code], "SCAN", title, subtitle + " · " + sub2)
    qr_html = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>上海落地通 · 分语种二维码立牌</title>
<style>{css}</style></head>
<body>
{sheets}
</body></html>"""
    with open(os.path.join(HERE, "qr-sheets.html"), "w", encoding="utf-8") as f:
        f.write(qr_html)
    print("WROTE qr-sheets.html (3 x A6)")


if __name__ == "__main__":
    qrs = build_qrs()
    build_html(qrs)
    print("DONE")
