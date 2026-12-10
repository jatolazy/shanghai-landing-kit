#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""分享面板用的两张二维码。

为什么是两张：应用有两个入口——带 sharecode 的托管域名（境内可达，印在物料上）
和 GitHub Pages 公开地址（境外搜索引擎抓取用）。分享面板按当前域名选图，
保证朋友扫到的是他自己能打开的那个地址。

运行：python3 scripts/build-qr.py
"""
import os
import qrcode
import qrcode.image.svg as svg

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), "icons")

TARGETS = {
    "qr-live.svg": "https://shanghai-landing-kit.app.workbuddy.host/?sharecode=OYZOTSFAPQ",
    "qr-public.svg": "https://jatolazy.github.io/shanghai-landing-kit/",
}

for name, url in TARGETS.items():
    qr = qrcode.QRCode(version=None, error_correction=qrcode.constants.ERROR_CORRECT_M,
                       box_size=10, border=2)
    qr.add_data(url)
    qr.make(fit=True)
    path = os.path.join(OUT, name)
    qr.make_image(image_factory=svg.SvgPathImage).save(path)
    print("wrote %s -> %s" % (name, url))
