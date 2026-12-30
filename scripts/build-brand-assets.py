#!/usr/bin/env python3
"""
Generate:
1. public/projects/services/ai-architecture.png — 1600x900 studio-grade AI pipeline diagram
2. public/og.png — 1200x630 social share card showcasing real Kinet poster proofs
"""

import os
import random
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = "/Users/josaba/Projects/products/kinet"
PUB = f"{ROOT}/public"

FONT_PATHS = {
    "bold": [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/Library/Fonts/Arial Bold.ttf",
    ],
    "regular": [
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/Library/Fonts/Arial.ttf",
    ],
    "mono": [
        "/System/Library/Fonts/Menlo.ttc",
        "/System/Library/Fonts/Supplemental/Courier New.ttf",
    ],
}


def load_font(style: str, size: int) -> ImageFont.FreeTypeFont:
    for p in FONT_PATHS[style]:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()  # type: ignore[return-value]


def make_backdrop(w: int, h: int, c_edge: tuple[int, int, int], c_center: tuple[int, int, int], grain: int = 3) -> Image.Image:
    sw, sh = 240, int(240 * h / w)
    bg = Image.new("RGB", (sw, sh))
    px = bg.load()
    cx, cy = sw * 0.5, sh * 0.36
    md = (sw * 0.65) ** 2 + (sh * 0.72) ** 2
    for y in range(sh):
        for x in range(sw):
            t = min(1.0, ((x - cx) ** 2 + (y - cy) ** 2) / md) ** 0.85
            px[x, y] = tuple(int(c_center[i] + (c_edge[i] - c_center[i]) * t) for i in range(3))
    bg = bg.resize((w, h), Image.Resampling.BICUBIC)
    rng = random.Random(108)
    raw = bytearray(bg.tobytes())
    noise = [rng.randint(-grain, grain) for _ in range(240 * 240)]
    for i in range(0, len(raw), 3):
        d = noise[(i // 3) % len(noise)]
        raw[i] = max(0, min(255, raw[i] + d))
        raw[i + 1] = max(0, min(255, raw[i + 1] + d))
        raw[i + 2] = max(0, min(255, raw[i + 2] + d))
    return Image.frombytes("RGB", (w, h), bytes(raw)).convert("RGBA")


def round_mask(w: int, h: int, r: int) -> Image.Image:
    s = 2
    m = Image.new("L", (w * s, h * s), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, w * s - 1, h * s - 1), radius=r * s, fill=255)
    return m.resize((w, h), Image.Resampling.LANCZOS)


def paste_card(canvas: Image.Image, card: Image.Image, xy: tuple[int, int], r: int, alpha: int = 85, offset=(0, 18), blur: int = 24) -> None:
    x, y = xy
    iw, ih = card.size
    pad = blur * 2 + 20
    sh = Image.new("RGBA", (iw + pad * 2, ih + pad * 2), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((pad, pad, pad + iw - 1, pad + ih - 1), radius=r, fill=(8, 12, 26, alpha))
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    canvas.alpha_composite(sh, (x - pad + offset[0], y - pad + offset[1]))
    canvas.paste(card, (x, y), round_mask(iw, ih, r))


# ============================================================
# 1. AI Production Architecture Diagram (1600x900)
# ============================================================
def build_ai_diagram() -> None:
    W, H = 1600, 900
    canvas = make_backdrop(W, H, (10, 15, 30), (22, 31, 60), grain=3)
    # Whisper-subtle architectural grid via alpha_composite (true 4% opacity)
    grid = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grid)
    for gx in range(80, W, 80):
        gd.line((gx, 0, gx, H), fill=(255, 255, 255, 11), width=1)
    for gy in range(80, H, 80):
        gd.line((0, gy, W, gy), fill=(255, 255, 255, 11), width=1)
    canvas.alpha_composite(grid)
    d = ImageDraw.Draw(canvas)

    f_eyebrow = load_font("mono", 17)
    f_title = load_font("bold", 34)
    f_step = load_font("mono", 16)
    f_node = load_font("bold", 25)
    f_body = load_font("regular", 18)
    f_tag = load_font("mono", 15)

    # Header
    d.text((88, 74), "PRODUCTION AI ARCHITECTURE", font=f_eyebrow, fill=(148, 166, 214, 240))
    d.text((88, 108), "Typed, grounded, and auditable end to end", font=f_title, fill=(250, 249, 245, 255))

    nodes = [
        ("01", "Validated Input", "Schema-checked request,\nrate limits & user scope", "ZOD / REST", False),
        ("02", "Grounded Context", "Scoped retrieval over\ndocs & relational data", "RAG + PG", False),
        ("03", "Model & Guardrails", "Structured JSON output,\ntool allowlist & retries", "TYPED CALL", True),
        ("04", "Verified Action", "Deterministic DB write,\naudit log & undo path", "TX + LOG", False),
    ]

    nw, nh = 312, 290
    gap = 52
    start_x = (W - (nw * 4 + gap * 3)) // 2
    ny = 232

    for i, (num, title, desc, tag, is_primary) in enumerate(nodes):
        nx = start_x + i * (nw + gap)

        card = Image.new("RGBA", (nw, nh), (0, 0, 0, 0))
        cd = ImageDraw.Draw(card, "RGBA")
        fill = (47, 57, 186, 255) if is_primary else (18, 25, 44, 255)
        border = (148, 160, 255, 110) if is_primary else (255, 255, 255, 34)
        cd.rounded_rectangle((0, 0, nw - 1, nh - 1), radius=20, fill=fill, outline=border, width=2)
        cd.line((22, 2, nw - 22, 2), fill=(255, 255, 255, 72 if is_primary else 34), width=1)

        cd.text((28, 30), f"STEP {num}", font=f_step, fill=(214, 220, 255, 235) if is_primary else (142, 158, 194, 230))
        cd.text((28, 76), title, font=f_node, fill=(255, 255, 255, 255))
        cd.multiline_text((28, 128), desc, font=f_body, fill=(228, 233, 255, 240) if is_primary else (182, 193, 216, 235), spacing=8)

        # Solid tinted tag pill (no alpha punch-through)
        tag_fill = (74, 84, 206, 255) if is_primary else (30, 40, 64, 255)
        tag_border = (165, 175, 255, 95) if is_primary else (255, 255, 255, 28)
        cd.rounded_rectangle((28, nh - 68, 178, nh - 30), radius=9, fill=tag_fill, outline=tag_border, width=1)
        cd.text((44, nh - 58), tag, font=f_tag, fill=(255, 255, 255, 245) if is_primary else (200, 210, 234, 245))

        paste_card(canvas, card, (nx, ny), r=20, alpha=130, offset=(0, 20), blur=28)

        if i < 3:
            ax1 = nx + nw + 8
            ax2 = nx + nw + gap - 10
            ay = ny + nh // 2
            d.line((ax1, ay, ax2, ay), fill=(165, 180, 235, 190), width=3)
            d.polygon([(ax2 + 2, ay), (ax2 - 11, ay - 7), (ax2 - 11, ay + 7)], fill=(165, 180, 235, 215))

    rail_y = 602
    rail_w = nw * 4 + gap * 3
    rail_h = 158
    rail = Image.new("RGBA", (rail_w, rail_h), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rail, "RGBA")
    rd.rounded_rectangle((0, 0, rail_w - 1, rail_h - 1), radius=20, fill=(14, 20, 36, 255), outline=(255, 255, 255, 28), width=2)
    rd.line((22, 2, rail_w - 22, 2), fill=(255, 255, 255, 30), width=1)

    checks = [
        ("FALLBACK PATH", "Deterministic error handling when a\nmodel times out or fails validation."),
        ("HUMAN OVERRIDE", "High-stakes mutations queue for\napproval instead of writing blindly."),
        ("COST & LATENCY LOGS", "Token usage, latency, and trace IDs\nrecorded on every model request."),
    ]
    col_w = rail_w // 3
    for idx, (label, copy) in enumerate(checks):
        cx = idx * col_w + 34
        if idx > 0:
            rd.line((idx * col_w, 30, idx * col_w, rail_h - 30), fill=(255, 255, 255, 22), width=1)
        rd.text((cx, 36), label, font=f_tag, fill=(156, 170, 255, 245))
        rd.multiline_text((cx, 74), copy, font=f_body, fill=(205, 214, 232, 240), spacing=8)

    paste_card(canvas, rail, (start_x, rail_y), r=20, alpha=110, offset=(0, 16), blur=22)

    for i in range(4):
        lx = start_x + i * (nw + gap) + nw // 2
        for dy in range(ny + nh + 12, rail_y - 10, 12):
            d.line((lx, dy, lx, min(dy + 6, rail_y - 10)), fill=(148, 163, 210, 115), width=2)

    os.makedirs(f"{PUB}/projects/services", exist_ok=True)
    canvas.convert("RGB").save(f"{PUB}/projects/services/ai-architecture.png", optimize=True)
    print("wrote public/projects/services/ai-architecture.png")


# ============================================================
# 2. Upgraded OG Social Preview Card (1200x630)
# ============================================================
def build_og_card() -> None:
    W, H = 1200, 630
    canvas = make_backdrop(W, H, (242, 243, 247), (252, 251, 248), grain=2)
    d = ImageDraw.Draw(canvas)

    # Subtle bottom hairline + brand accent bar
    d.rectangle((0, H - 6, W, H), fill=(47, 57, 186, 255))

    # Left column typography
    f_kinet = load_font("bold", 34)
    f_sub = load_font("regular", 15)
    f_h1 = load_font("bold", 54)
    f_lead = load_font("regular", 23)
    f_meta = load_font("mono", 16)

    # Geometric Kinet monogram mark + lockup
    d.polygon(
        [(68, 72), (56, 78), (56, 112), (68, 118), (68, 102), (86, 117), (101, 117), (76, 95), (100, 72), (87, 72), (68, 90)],
        fill=(16, 24, 40, 255),
    )
    d.text((116, 72), "Kinet", font=f_kinet, fill=(16, 24, 40, 255))
    d.text((118, 109), "S O L U T I O N S", font=f_sub, fill=(71, 84, 103, 255))

    d.multiline_text((56, 200), "Products\nFounders\nRely On", font=f_h1, fill=(16, 24, 40, 255), spacing=8)
    d.multiline_text(
        (56, 420),
        "Web, mobile, backend, and AI products\nbuilt for real users and real revenue.",
        font=f_lead,
        fill=(71, 84, 103, 255),
        spacing=8,
    )
    d.text((56, 540), "kinetsolutions.dev", font=f_meta, fill=(47, 57, 186, 255))

    # Right column: layered real Kinet posters
    p_back = Image.open(f"{PUB}/projects/freshmanexam/hero.png").convert("RGBA").resize((520, 293), Image.Resampling.LANCZOS)
    p_mid = Image.open(f"{PUB}/projects/agaholding/hero.png").convert("RGBA").resize((520, 293), Image.Resampling.LANCZOS)
    p_front = Image.open(f"{PUB}/projects/havanacademy/hero.png").convert("RGBA").resize((540, 304), Image.Resampling.LANCZOS)

    paste_card(canvas, p_back, (610, 62), r=18, alpha=52, offset=(0, 14), blur=22)
    paste_card(canvas, p_mid, (648, 286), r=18, alpha=68, offset=(0, 18), blur=26)
    paste_card(canvas, p_front, (568, 168), r=18, alpha=95, offset=(0, 22), blur=30)

    canvas.convert("RGB").save(f"{PUB}/og.png", optimize=True)
    print("wrote public/og.png (1200x630)")


if __name__ == "__main__":
    build_ai_diagram()
    build_og_card()
