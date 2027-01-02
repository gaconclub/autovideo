#!/usr/bin/env python3
"""Sinh poster bìa RIÊNG kèm clip (Bom 2027-01-02 10:59/11:00).
Không chèn vào video, không đổi nội dung/thời lượng. Đầu vào là ảnh nền
thiết kế riêng + TIÊU ĐỀ POSTER + DÒNG PHỤ POSTER trong kịch bản.
Đầu ra poster.jpg + poster-qc.json trong thư mục ra.
"""
import argparse, hashlib, io, json, os, sys, urllib.request
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENGINE = os.path.dirname(os.path.abspath(__file__))
FONT_DAM = os.path.join(ENGINE, "assets/fonts/BeVietnamPro-ExtraBold.ttf")
FONT_VUA = os.path.join(ENGINE, "assets/fonts/BeVietnamPro-SemiBold.ttf")

def doc_anh(nguon):
    if nguon.startswith("https://"):
        with urllib.request.urlopen(nguon, timeout=60) as r:
            data = r.read()
        return Image.open(io.BytesIO(data)).convert("RGB"), hashlib.sha256(data).hexdigest()
    for goc in (ROOT, ENGINE):
        tep = os.path.normpath(os.path.join(goc, nguon))
        if tep.startswith(goc) and os.path.exists(tep):
            data = open(tep, "rb").read()
            return Image.open(io.BytesIO(data)).convert("RGB"), hashlib.sha256(data).hexdigest()
    raise SystemExit(f"POSTER: không thấy tệp ảnh {nguon!r} trong kho")

def phu_kin(img, w, h):
    ti = max(w / img.width, h / img.height)
    img = img.resize((round(img.width * ti), round(img.height * ti)), Image.LANCZOS)
    x = (img.width - w) // 2; y = (img.height - h) // 2
    return img.crop((x, y, x + w, y + h))

def ngat(draw, text, font, rong):
    dong, cur = [], ""
    for tu in text.split():
        thu = (cur + " " + tu).strip()
        if cur and draw.textbbox((0, 0), thu, font=font)[2] > rong:
            dong.append(cur); cur = tu
        else:
            cur = thu
    if cur: dong.append(cur)
    return dong

def chon_font(draw, text, duong, co_lon, co_nho, rong, max_dong):
    co = co_lon
    while co > co_nho:
        font = ImageFont.truetype(duong, co)
        if len(ngat(draw, text, font, rong)) <= max_dong:
            return font, co
        co -= 4
    return ImageFont.truetype(duong, co_nho), co_nho

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", required=True)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    data = json.load(open(a.data, encoding="utf-8"))
    po = data.get("poster") or {}
    if not po.get("anh") or not po.get("tieuDe") or not po.get("dongPhu"):
        raise SystemExit("POSTER: thiếu POSTER/TIÊU ĐỀ POSTER/DÒNG PHỤ POSTER")
    doc = data.get("kho") == "16:9"
    W, H = (1920, 1080) if doc else (1080, 1920)
    img, sha = doc_anh(po["anh"])
    # Cổng lặp cảnh 1 theo hash thật, không chỉ đường dẫn.
    canh1 = (data.get("canh") or [{}])[0].get("anh") or ""
    if canh1 and not canh1.startswith("http"):
        try:
            _, sha1 = doc_anh(canh1)
            if sha == sha1:
                raise SystemExit("POSTER lặp nguyên ảnh cảnh 1 (trùng SHA256). Thiết kế bìa riêng.")
        except BaseException as e:
            if "lặp nguyên" in str(e): raise
    nen = phu_kin(img, W, H)
    nen = ImageEnhance.Color(nen).enhance(1.12)
    nen = ImageEnhance.Contrast(nen).enhance(1.06)
    # Gradient tối đáy + nhẹ đỉnh để chữ nổi, ảnh vẫn là chính.
    phu = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    px = phu.load()
    for y in range(H):
        u = y / H
        alpha = int(90 * max(0, 0.28 - u) / 0.28 + 225 * max(0, (u - 0.42) / 0.58) ** 1.35)
        for x in range(0, W, 4):
            for dx in range(4):
                if x + dx < W: px[x + dx, y] = (5, 9, 18, min(235, alpha))
    nen = Image.alpha_composite(nen.convert("RGBA"), phu)
    d = ImageDraw.Draw(nen)
    le = 72 if not doc else 96
    rong = W - le * 2
    # Nhãn nhỏ + thanh nhấn.
    font_nhan = ImageFont.truetype(FONT_DAM, 34 if not doc else 32)
    d.rounded_rectangle((le, le, le + 250, le + 58), radius=29, fill=(255, 179, 64, 255))
    d.text((le + 28, le + 10), "XEM NGAY", font=font_nhan, fill=(24, 16, 4, 255))
    font_td, co_td = chon_font(d, po["tieuDe"].upper(), FONT_DAM,
                                118 if not doc else 104, 54, rong, 4)
    dong_td = ngat(d, po["tieuDe"].upper(), font_td, rong)
    cao_td = len(dong_td) * co_td * 1.08
    font_phu, co_phu = chon_font(d, po["dongPhu"], FONT_VUA,
                                 52 if not doc else 46, 34, rong, 3)
    dong_phu = ngat(d, po["dongPhu"], font_phu, rong)
    cao_phu = len(dong_phu) * co_phu * 1.22
    y = H - (120 if not doc else 84) - cao_phu - 34 - cao_td
    d.rounded_rectangle((le, y - 34, le + 150, y - 20), radius=7, fill=(255, 87, 112, 255))
    for dong in dong_td:
        d.text((le, y), dong, font=font_td, fill=(255, 255, 255, 255),
               stroke_width=2, stroke_fill=(0, 0, 0, 160))
        y += co_td * 1.08
    y += 34
    for dong in dong_phu:
        d.text((le, y), dong, font=font_phu, fill=(255, 226, 170, 255),
               stroke_width=1, stroke_fill=(0, 0, 0, 150))
        y += co_phu * 1.22
    os.makedirs(a.out, exist_ok=True)
    tep = os.path.join(a.out, "poster.jpg")
    nen.convert("RGB").save(tep, quality=92)
    qc = {"dat": True, "tep": "poster.jpg", "rong": W, "cao": H,
          "tieuDe": po["tieuDe"], "dongPhu": po["dongPhu"],
          "anhNen": po["anh"], "sha256AnhNen": sha,
          "soDongTieuDe": len(dong_td), "coChuTieuDe": co_td,
          "soDongPhu": len(dong_phu), "coChuPhu": co_phu,
          "chenVaoVideo": False,
          "ghiChu": "Poster bìa riêng kèm clip cho danh sách/web/metadata; không thêm cảnh, không đổi thời lượng video."}
    json.dump(qc, open(os.path.join(a.out, "poster-qc.json"), "w", encoding="utf-8"),
              ensure_ascii=False, indent=2)
    print(json.dumps(qc, ensure_ascii=False))

if __name__ == "__main__":
    main()
