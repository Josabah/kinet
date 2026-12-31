#!/usr/bin/env python3
"""
Compose poster-grade 1600x900 (16:9 Retina) portfolio showcase frames from
verified, fully-loaded captures. Uses exact normalized fractional crops so
zero black bars or out-of-bounds slices can ever occur.
"""

import os
import random
from PIL import Image, ImageDraw, ImageFilter

ROOT = "/Users/josaba/Projects/products/kinet"
V4 = f"{ROOT}/research/captures/v4"
V3 = f"{ROOT}/research/captures/v3"
V2 = f"{ROOT}/research/captures/v2"
V1 = f"{ROOT}/research/captures"
LEG = f"{ROOT}/research/captures/legacy"
PUB = f"{ROOT}/public/projects"

W, H = 1600, 900


def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def make_backdrop(c_edge: str, c_center: str, grain: int = 3, seed: int = 42) -> Image.Image:
    er, eg, eb = hex_rgb(c_edge)
    cr, cg, cb = hex_rgb(c_center)
    small_w, small_h = 320, 180
    bg = Image.new("RGB", (small_w, small_h))
    px = bg.load()
    cx, cy = small_w * 0.48, small_h * 0.34
    max_d = (small_w * 0.65) ** 2 + (small_h * 0.72) ** 2
    for y in range(small_h):
        dy2 = (y - cy) ** 2
        for x in range(small_w):
            t = min(1.0, ((x - cx) ** 2 + dy2) / max_d) ** 0.85
            px[x, y] = (
                int(cr + (er - cr) * t),
                int(cg + (eg - cg) * t),
                int(cb + (eb - cb) * t),
            )
    bg = bg.resize((W, H), Image.Resampling.BICUBIC)
    if grain > 0:
        rng = random.Random(seed)
        noise = Image.new("L", (240, 240))
        npx = noise.load()
        for y in range(240):
            for x in range(240):
                npx[x, y] = 128 + rng.randint(-grain, grain)
        full_noise = Image.new("L", (W, H))
        for ty in range(0, H, 240):
            for tx in range(0, W, 240):
                full_noise.paste(noise, (tx, ty))
        raw = bytearray(bg.tobytes())
        nbytes = full_noise.tobytes()
        for i in range(0, len(raw), 3):
            d = nbytes[i // 3] - 128
            raw[i] = max(0, min(255, raw[i] + d))
            raw[i + 1] = max(0, min(255, raw[i + 1] + d))
            raw[i + 2] = max(0, min(255, raw[i + 2] + d))
        bg = Image.frombytes("RGB", (W, H), bytes(raw))
    return bg.convert("RGBA")


def round_mask(w: int, h: int, r: int) -> Image.Image:
    scale = 2
    m = Image.new("L", (w * scale, h * scale), 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle((0, 0, w * scale - 1, h * scale - 1), radius=r * scale, fill=255)
    return m.resize((w, h), Image.Resampling.LANCZOS)


def paste_shadowed(
    canvas: Image.Image,
    item: Image.Image,
    xy: tuple[int, int],
    radius: int,
    ambient_alpha: int = 44,
    cast_alpha: int = 96,
    cast_offset: tuple[int, int] = (0, 26),
    cast_blur: int = 34,
) -> None:
    x, y = xy
    iw, ih = item.size
    mask = round_mask(iw, ih, radius)

    pad = cast_blur * 2 + 20
    sh = Image.new("RGBA", (iw + pad * 2, ih + pad * 2), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle(
        (pad, pad, pad + iw - 1, pad + ih - 1),
        radius=radius,
        fill=(6, 10, 24, cast_alpha),
    )
    sh = sh.filter(ImageFilter.GaussianBlur(cast_blur))
    canvas.alpha_composite(sh, (x - pad + cast_offset[0], y - pad + cast_offset[1]))

    sh2 = Image.new("RGBA", (iw + 40, ih + 40), (0, 0, 0, 0))
    sd2 = ImageDraw.Draw(sh2)
    sd2.rounded_rectangle(
        (20, 20, 20 + iw - 1, 20 + ih - 1),
        radius=radius,
        fill=(6, 10, 24, ambient_alpha),
    )
    sh2 = sh2.filter(ImageFilter.GaussianBlur(6))
    canvas.alpha_composite(sh2, (x - 20, y - 16))

    canvas.paste(item, (x, y), mask)


def clean_crop(
    path: str,
    crop_frac: tuple[float, float, float, float] | None = None,
    trim_right_px: int = 12,
) -> Image.Image:
    im = Image.open(path).convert("RGB")
    w, h = im.size
    if crop_frac is not None:
        l, t, r, b = crop_frac
        box = (
            max(0, int(round(w * l))),
            max(0, int(round(h * t))),
            min(w, int(round(w * r))),
            min(h, int(round(h * b))),
        )
        assert box[2] > box[0] and box[3] > box[1], f"Bad crop {box} for {path} ({w}x{h})"
        return im.crop(box)
    return im.crop((0, 0, max(1, w - trim_right_px), h))


def make_window(
    shot: Image.Image,
    target_w: int,
    max_h: int | None = None,
    dark_chrome: bool = False,
    radius: int = 16,
    bar_h: int = 28,
) -> Image.Image:
    sw, sh = shot.size
    content_h = int(round(target_w * (sh / sw)))
    if max_h is not None and content_h + bar_h > max_h:
        content_h = max_h - bar_h
        target_w = int(round(content_h * (sw / sh)))

    resized = shot.resize((target_w, content_h), Image.Resampling.LANCZOS)
    total_h = content_h + bar_h
    win = Image.new("RGBA", (target_w, total_h), (0, 0, 0, 0))
    bg = (22, 27, 38, 255) if dark_chrome else (246, 247, 249, 255)
    border = (255, 255, 255, 30) if dark_chrome else (16, 24, 40, 26)
    divider = (255, 255, 255, 20) if dark_chrome else (16, 24, 40, 16)
    dot_colors = (
        [(90, 98, 115, 220), (90, 98, 115, 180), (90, 98, 115, 140)]
        if dark_chrome
        else [(203, 213, 225, 255), (203, 213, 225, 255), (203, 213, 225, 255)]
    )

    d = ImageDraw.Draw(win)
    d.rectangle((0, 0, target_w, bar_h), fill=bg)
    for idx, col in enumerate(dot_colors):
        cx = 16 + idx * 14
        cy = bar_h // 2
        d.ellipse((cx - 4, cy - 4, cx + 4, cy + 4), fill=col)
    d.line((0, bar_h - 1, target_w, bar_h - 1), fill=divider, width=1)
    win.paste(resized.convert("RGBA"), (0, bar_h))

    stroke = Image.new("RGBA", (target_w, total_h), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stroke)
    sd.rounded_rectangle((0, 0, target_w - 1, total_h - 1), radius=radius, outline=border, width=2)
    win.alpha_composite(stroke)
    return win


def make_phone(shot: Image.Image, target_w: int = 290, bezel: int = 10, outer_r: int = 38) -> Image.Image:
    inner_w = target_w - bezel * 2
    sw, sh = shot.size
    inner_h = int(round(inner_w * (sh / sw)))
    total_h = inner_h + bezel * 2
    inner_r = outer_r - bezel

    phone = Image.new("RGBA", (target_w, total_h), (0, 0, 0, 0))
    d = ImageDraw.Draw(phone)
    d.rounded_rectangle((0, 0, target_w - 1, total_h - 1), radius=outer_r, fill=(14, 19, 32, 255))
    d.rounded_rectangle(
        (0, 0, target_w - 1, total_h - 1),
        radius=outer_r,
        outline=(255, 255, 255, 44),
        width=2,
    )
    resized = shot.resize((inner_w, inner_h), Image.Resampling.LANCZOS)
    imask = round_mask(inner_w, inner_h, inner_r)
    phone.paste(resized.convert("RGBA"), (bezel, bezel), imask)
    return phone


def save_poster(img: Image.Image, path: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.convert("RGB").save(path, format="PNG", optimize=True)
    print(f"wrote {path} ({img.size[0]}x{img.size[1]})")


def stage_single(
    src: str,
    dst: str,
    c_edge: str,
    c_center: str,
    dark_chrome: bool = False,
    trim_right_px: int = 12,
    crop_frac=None,
    max_w: int = 1360,
    max_h: int = 788,
    seed: int = 10,
) -> None:
    bg = make_backdrop(c_edge, c_center, seed=seed)
    shot = clean_crop(src, crop_frac=crop_frac, trim_right_px=trim_right_px)
    win = make_window(shot, max_w, max_h=max_h, dark_chrome=dark_chrome, radius=16, bar_h=28)
    x = (W - win.size[0]) // 2
    y = (H - win.size[1]) // 2
    paste_shadowed(
        bg,
        win,
        (x, y),
        radius=16,
        cast_alpha=68 if not dark_chrome else 125,
        cast_offset=(0, 22),
        cast_blur=30,
    )
    save_poster(bg, dst)


# ============================================================
# 1. HAVAN ACADEMY — My Courses (2 full rows) + Live Android App
# ============================================================
bg = make_backdrop("#0B1442", "#1B2E7A", seed=11)
havan_web = make_window(clean_crop(f"{V3}/havan-my-courses-2row.png", trim_right_px=12), 1160, max_h=788, radius=16)
paste_shadowed(bg, havan_web, (68, (H - havan_web.size[1]) // 2), radius=16, cast_alpha=125)
havan_app = make_phone(clean_crop(f"{PUB}/havanacademy/app-home.png", trim_right_px=0), target_w=302, bezel=10, outer_r=38)
paste_shadowed(bg, havan_app, (1234, (H - havan_app.size[1]) // 2), radius=38, cast_alpha=140, cast_offset=(0, 30), cast_blur=38)
save_poster(bg, f"{PUB}/havanacademy/hero.png")

stage_single(f"{V3}/havan-my-courses-2row.png", f"{PUB}/havanacademy/dashboard.png", "#E6EBF5", "#F7F8FC", seed=12)
stage_single(f"{V2}/havan-course-detail.png", f"{PUB}/havanacademy/course-detail.png", "#E6EBF5", "#F7F8FC", seed=13)
stage_single(f"{V2}/havan-exam-center.png", f"{PUB}/havanacademy/exam-center.png", "#E6EBF5", "#F7F8FC", seed=14)


# ============================================================
# 2. FRESHMANEXAM — Universities Grid + Active Math Logic Runner
# ============================================================
bg = make_backdrop("#DCE2F0", "#F3F5FB", seed=21)
fe_back = make_window(clean_crop(f"{V2}/fe-universities-clean.png", trim_right_px=12), 1160, max_h=720, radius=16)
paste_shadowed(bg, fe_back, (68, 62), radius=16, cast_alpha=54)
fe_runner_crop = clean_crop(f"{V2}/fe-runner-math.png", crop_frac=(0.055, 0.125, 0.945, 0.725))
fe_front = make_window(fe_runner_crop, 820, max_h=430, radius=14, bar_h=24)
paste_shadowed(bg, fe_front, (716, 446), radius=14, cast_alpha=92, cast_offset=(0, 24), cast_blur=30)
save_poster(bg, f"{PUB}/freshmanexam/hero.png")

stage_single(f"{V2}/fe-universities-clean.png", f"{PUB}/freshmanexam/universities.png", "#E5E9F3", "#F7F8FC", seed=22)
stage_single(f"{V2}/fe-runner-math.png", f"{PUB}/freshmanexam/exams.png", "#E5E9F3", "#F7F8FC", seed=23)
stage_single(f"{V2}/fe-leaderboard.png", f"{PUB}/freshmanexam/leaderboard.png", "#E5E9F3", "#F7F8FC", seed=24)


# ============================================================
# 3. UAT MODEL — Live CBT Runner + Math Review Inset
# ============================================================
bg = make_backdrop("#0B1333", "#1A2B6B", seed=31)
uat_main = make_window(clean_crop(f"{V2}/uat-cbt-runner.png", trim_right_px=12), 1200, max_h=776, radius=16)
paste_shadowed(bg, uat_main, (64, 62), radius=16, cast_alpha=125)
uat_math_crop = clean_crop(f"{V2}/uat-review-math.png", crop_frac=(0.155, 0.365, 0.840, 0.815))
uat_inset = make_window(uat_math_crop, 620, max_h=400, radius=14, bar_h=22)
paste_shadowed(bg, uat_inset, (916, 488), radius=14, cast_alpha=140, cast_offset=(0, 24), cast_blur=30)
save_poster(bg, f"{PUB}/uatmodel/hero.png")

stage_single(f"{V2}/uat-cbt-runner.png", f"{PUB}/uatmodel/packages.png", "#E6EBF5", "#F7F8FC", seed=32)
stage_single(f"{V2}/uat-leaderboard.png", f"{PUB}/uatmodel/leaderboard.png", "#0B1333", "#1A2B6B", seed=33)
stage_single(f"{V2}/uat-review-math.png", f"{PUB}/uatmodel/review-math.png", "#E6EBF5", "#F7F8FC", seed=34)


# ============================================================
# 4. AGA HOLDING — Commissions + Sales Reports Ledger
# ============================================================
bg = make_backdrop("#0C1220", "#1C263D", seed=41)
aga_back = make_window(clean_crop(f"{V2}/aga-commissions.png", trim_right_px=12), 1190, max_h=770, radius=16)
paste_shadowed(bg, aga_back, (64, 58), radius=16, cast_alpha=125)
aga_ledger_crop = clean_crop(f"{V2}/aga-aau-sales-ledger.png", crop_frac=(0.220, 0.115, 0.975, 0.960))
aga_front = make_window(aga_ledger_crop, 690, max_h=500, radius=14, bar_h=22)
paste_shadowed(bg, aga_front, (848, 368), radius=14, cast_alpha=145, cast_offset=(0, 26), cast_blur=34)
save_poster(bg, f"{PUB}/agaholding/hero.png")

stage_single(f"{V2}/aga-commissions.png", f"{PUB}/agaholding/commissions.png", "#E7EBF2", "#F8F9FC", seed=42)
stage_single(f"{V2}/aga-aau-sales-ledger.png", f"{PUB}/agaholding/sales-ledger.png", "#E7EBF2", "#F8F9FC", seed=43)
stage_single(f"{V2}/aga-ekp-detail.png", f"{PUB}/agaholding/company-catalog.png", "#E7EBF2", "#F8F9FC", seed=44)
stage_single(f"{V2}/aga-companies.png", f"{PUB}/agaholding/companies.png", "#E7EBF2", "#F8F9FC", seed=45)


# ============================================================
# 5. ENTRANCE MODEL — FULL Hero (headline + CTAs + face) + Loaded Android App
# ============================================================
bg = make_backdrop("#080E38", "#192673", seed=51)
# Fit the full 1024x825 capture cleanly with headline, CTAs, face, and booklet all visible
em_web = make_window(clean_crop(f"{V3}/em-full-hero.png", trim_right_px=12), 1140, max_h=800, radius=16)
paste_shadowed(bg, em_web, (116, (H - em_web.size[1]) // 2), radius=16, cast_alpha=125)
em_app = make_phone(clean_crop(f"{PUB}/entrancemodel/app-learning.png", trim_right_px=0), target_w=302, bezel=10, outer_r=38)
paste_shadowed(bg, em_app, (1192, (H - em_app.size[1]) // 2), radius=38, cast_alpha=145, cast_offset=(0, 30), cast_blur=38)
save_poster(bg, f"{PUB}/entrancemodel/hero.png")

stage_single(f"{V3}/em-full-hero.png", f"{PUB}/entrancemodel/web-hero.png", "#080E38", "#192673", seed=52, max_h=800)


# ============================================================
# 6. PULLTALK — Open-Source Chrome Extension Poster
# ============================================================
stage_single(
    f"{V1}/web-pulltalk-repo.png",
    f"{PUB}/pulltalk/hero.png",
    "#0A0D12",
    "#18202E",
    dark_chrome=True,
    crop_frac=(0.0, 0.130, 0.985, 0.985),
    max_w=1380,
    max_h=790,
    seed=61,
)
stage_single(
    f"{V1}/web-pulltalk-readme.png",
    f"{PUB}/pulltalk/readme.png",
    "#0A0D12",
    "#18202E",
    dark_chrome=True,
    crop_frac=(0.0, 0.115, 0.985, 0.985),
    max_w=1380,
    max_h=790,
    seed=62,
)


# ============================================================
# 7. POV.ET — Uploaded Archival Masonry + Mobile Archive Poster
# ============================================================
bg = make_backdrop("#E5E7EB", "#F5F6F7", seed=71)
povet_web = make_window(clean_crop(f"{LEG}/povet/uploaded-masonry.jpg", trim_right_px=0), 1160, max_h=790, radius=16)
paste_shadowed(bg, povet_web, (76, (H - povet_web.size[1]) // 2), radius=16, cast_alpha=68)
# Crop Android Chrome browser bar off the top of story-mobile/povet.png
povet_mobile_crop = clean_crop(f"{ROOT}/public/story-mobile/povet.png", crop_frac=(0.0, 0.105, 1.0, 0.985))
povet_phone = make_phone(povet_mobile_crop, target_w=302, bezel=10, outer_r=38)
paste_shadowed(bg, povet_phone, (1216, (H - povet_phone.size[1]) // 2), radius=38, cast_alpha=105, cast_offset=(0, 28), cast_blur=36)
save_poster(bg, f"{PUB}/povet/hero.png")

stage_single(f"{LEG}/povet/uploaded-masonry.jpg", f"{PUB}/povet/masonry.png", "#E5E7EB", "#F5F6F7", trim_right_px=0, max_h=800, seed=72)
stage_single(f"{LEG}/povet/explore.png", f"{PUB}/povet/explore.png", "#E5E7EB", "#F5F6F7", seed=73)
stage_single(f"{LEG}/povet/post.png", f"{PUB}/povet/post.png", "#E5E7EB", "#F5F6F7", seed=74)
stage_single(f"{LEG}/povet/image-detail.png", f"{PUB}/povet/image-detail.png", "#0F172A", "#1E293B", dark_chrome=True, seed=75)


# ============================================================
# 8. KIDUS PETROS — Public Gallery + Custom Admin CMS Poster
# ============================================================
bg = make_backdrop("#082233", "#11415E", seed=81)
kp_gallery = make_window(clean_crop(f"{LEG}/kiduspetros/gallery.png", trim_right_px=12), 1180, max_h=720, radius=16)
paste_shadowed(bg, kp_gallery, (64, 58), radius=16, cast_alpha=125)
kp_admin = make_window(clean_crop(f"{LEG}/kiduspetros/admin.png", trim_right_px=12), 780, max_h=470, radius=14, bar_h=24)
paste_shadowed(bg, kp_admin, (756, 386), radius=14, cast_alpha=145, cast_offset=(0, 24), cast_blur=32)
save_poster(bg, f"{PUB}/kiduspetros/hero.png")

stage_single(f"{LEG}/kiduspetros/hero.png", f"{PUB}/kiduspetros/home.png", "#E6ECF0", "#F5F8FA", seed=82)
stage_single(f"{LEG}/kiduspetros/about.png", f"{PUB}/kiduspetros/about.png", "#E6ECF0", "#F5F8FA", seed=83)
stage_single(f"{LEG}/kiduspetros/gallery.png", f"{PUB}/kiduspetros/gallery.png", "#E6ECF0", "#F5F8FA", seed=84)
stage_single(f"{LEG}/kiduspetros/admin.png", f"{PUB}/kiduspetros/admin.png", "#E6ECF0", "#F5F8FA", seed=85)


# ============================================================
# 9. BRIJE — Creator Discovery Landing + Creator Dashboard Poster
# ============================================================
bg = make_backdrop("#E8E1D9", "#F7F4F0", seed=91)
brije_back = make_window(clean_crop(f"{LEG}/brije/hero.png", trim_right_px=12), 1180, max_h=720, radius=16)
paste_shadowed(bg, brije_back, (64, 58), radius=16, cast_alpha=56)
brije_dash = make_window(clean_crop(f"{LEG}/brije/creator-dashboard.png", trim_right_px=12), 750, max_h=446, radius=14, bar_h=24)
paste_shadowed(bg, brije_dash, (790, 424), radius=14, cast_alpha=92, cast_offset=(0, 24), cast_blur=32)
save_poster(bg, f"{PUB}/brije/hero.png")

stage_single(f"{LEG}/brije/brand-dashboard.png", f"{PUB}/brije/brand-dashboard.png", "#ECE6DF", "#F9F7F4", seed=92)
stage_single(f"{LEG}/brije/creator-dashboard.png", f"{PUB}/brije/creator-dashboard.png", "#ECE6DF", "#F9F7F4", seed=93)


# ============================================================
# 10. ADMIN CONSOLES (v4) — Havan Academy, FreshmanExam, Entrance Model
# ============================================================
# Havan Academy admin (4 curated views)
stage_single(
    f"{V4}/ha-admin-dashboard.png",
    f"{PUB}/havanacademy/admin-dashboard.png",
    "#0B1442",
    "#1B2E7A",
    dark_chrome=True,
    crop_frac=(0.0, 0.0, 0.976, 0.808),
    max_w=1380,
    max_h=792,
    seed=101,
)
stage_single(
    f"{V4}/ha-admin-curriculum.png",
    f"{PUB}/havanacademy/admin-curriculum.png",
    "#E6EBF5",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.992, 0.920),
    max_w=1380,
    max_h=792,
    seed=102,
)
stage_single(
    f"{V4}/ha-admin-lessons.png",
    f"{PUB}/havanacademy/admin-lessons.png",
    "#E6EBF5",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.976, 0.935),
    max_w=1380,
    max_h=792,
    seed=103,
)
stage_single(
    f"{V4}/ha-admin-competition.png",
    f"{PUB}/havanacademy/admin-competition.png",
    "#E6EBF5",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.976, 0.912),
    max_w=1380,
    max_h=792,
    seed=104,
)

# FreshmanExam admin — unified executive dashboard (top KPIs + bottom trends/catalog, zero handle)
fe_top = clean_crop(f"{V4}/fe-admin-dashboard-top.png", crop_frac=(0.172, 0.172, 0.986, 0.372))
fe_bot = clean_crop(f"{V4}/fe-admin-dashboard-bottom.png", crop_frac=(0.172, 0.095, 0.986, 0.880))
fe_merged = Image.new("RGB", (fe_top.size[0], fe_top.size[1] + fe_bot.size[1]), (248, 250, 252))
fe_merged.paste(fe_top, (0, 0))
fe_merged.paste(fe_bot, (0, fe_top.size[1]))
bg = make_backdrop("#0B1442", "#1B2E7A", seed=111)
fe_win = make_window(fe_merged, 1260, max_h=792, dark_chrome=True, radius=16, bar_h=28)
paste_shadowed(bg, fe_win, ((W - fe_win.size[0]) // 2, (H - fe_win.size[1]) // 2), radius=16, cast_alpha=125)
save_poster(bg, f"{PUB}/freshmanexam/admin-dashboard.png")

stage_single(
    f"{V4}/fe-admin-math-builder.png",
    f"{PUB}/freshmanexam/admin-math-builder.png",
    "#E5E9F3",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.988, 0.870),
    max_w=1380,
    max_h=792,
    seed=112,
)
stage_single(
    f"{V4}/fe-admin-import-review.png",
    f"{PUB}/freshmanexam/admin-import-review.png",
    "#E5E9F3",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.988, 0.985),
    max_w=1380,
    max_h=792,
    seed=113,
)
stage_single(
    f"{V4}/fe-admin-universities.png",
    f"{PUB}/freshmanexam/admin-universities.png",
    "#E5E9F3",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.988, 0.862),
    max_w=1380,
    max_h=792,
    seed=114,
)

# Entrance Model admin (3 curated views — 1 existing + 3 new = 2x2 grid)
stage_single(
    f"{V4}/em-admin-exams.png",
    f"{PUB}/entrancemodel/admin-exams.png",
    "#E5E9F3",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.988, 0.985),
    max_w=1380,
    max_h=792,
    seed=121,
)
stage_single(
    f"{V4}/em-admin-exam-builder.png",
    f"{PUB}/entrancemodel/admin-exam-builder.png",
    "#080E38",
    "#192673",
    dark_chrome=True,
    crop_frac=(0.0, 0.0, 0.988, 0.914),
    max_w=1380,
    max_h=792,
    seed=122,
)
stage_single(
    f"{V4}/em-admin-blogs.png",
    f"{PUB}/entrancemodel/admin-blogs.png",
    "#E5E9F3",
    "#F7F8FC",
    crop_frac=(0.0, 0.0, 0.988, 0.618),
    max_w=1380,
    max_h=792,
    seed=123,
)

print("ALL 44 POSTERS COMPOSED!")
