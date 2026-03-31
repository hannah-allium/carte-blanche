#!/usr/bin/env python3
"""Generate Instagram carousel images (1080x1350, 4:5) for each archetype."""

from PIL import Image, ImageDraw, ImageFont
import math
import os
import textwrap

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "carousel-images")
os.makedirs(OUTPUT_DIR, exist_ok=True)

W = 1080
H = 1350
BG = (10, 10, 15)        # #0A0A0F
BLUE = (43, 124, 255)    # #2B7CFF
WHITE = (255, 251, 243)  # #FFFBF3
MUTED = (138, 138, 154)  # #8A8A9A
MARGIN = 90

ARCHETYPES = {
    "architect": {
        "name": "the architect",
        "tagline": "you see how things connect when nobody else is paying attention.",
        "summary": "you see broken systems and can\u2019t rest until they work. you\u2019ve spent years building infrastructure inside companies that had no idea what they had.",
        "roles": [
            "chief of staff (startup)",
            "AI implementation consulting",
            "revenue operations",
            "fractional COO",
            "process design consulting",
        ],
    },
    "narrator": {
        "name": "the narrator",
        "tagline": "you know exactly what something should feel like before it exists.",
        "summary": "your skill isn\u2019t just writing. it\u2019s taste \u2014 knowing what belongs and what doesn\u2019t. in 2026, the person who can cut through AI-generated noise is worth more than ever.",
        "roles": [
            "brand strategy / consulting",
            "content marketing, startup",
            "personal brand business",
            "ghostwriting for executives & founders",
            "creative direction, boutique agency",
        ],
    },
    "conductor": {
        "name": "the conductor",
        "tagline": "you don\u2019t build things. you build the room where things get built.",
        "summary": "you read rooms the way other people read spreadsheets. you create energy between people and build trust faster than anyone you know.",
        "roles": [
            "partnerships & business development",
            "community building",
            "fractional CMO",
            "client success, startup",
            "event production & experience design",
        ],
    },
    "cartographer": {
        "name": "the cartographer",
        "tagline": "you see the whole board when everyone else is staring at their one piece.",
        "summary": "you don\u2019t just process information \u2014 you reassemble it into something nobody else can see. you\u2019re tired of producing clarity for people who don\u2019t act on it.",
        "roles": [
            "independent strategy consulting",
            "venture scouting / analysis",
            "strategy, AI company",
            "fractional chief strategy officer",
            "market intelligence & research",
        ],
    },
    "alchemist": {
        "name": "the alchemist",
        "tagline": "the gap between what is and what could be keeps you up at night.",
        "summary": "you can\u2019t stop building things. your actual job bored you. the thing you were building on the side at 11pm was the most alive you\u2019ve felt in years.",
        "roles": [
            "product management, AI startup",
            "niche agency or studio founder",
            "creator business",
            "startup operator (early employee)",
            "innovation & new ventures",
        ],
    },
}


def get_font(size, bold=False):
    candidates = [
        "/System/Library/Fonts/Supplemental/Georgia Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Georgia.ttf",
        "/System/Library/Fonts/NewYork.ttf",
        "/System/Library/Fonts/Times.ttc",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                continue
    return ImageFont.load_default()


def get_italic_font(size):
    candidates = [
        "/System/Library/Fonts/Supplemental/Georgia Italic.ttf",
        "/System/Library/Fonts/Supplemental/Georgia.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                continue
    return ImageFont.load_default()


def text_centered(draw, y, text, font, fill, max_width=None, line_spacing=1.5):
    """Draw multiline centered text, return bottom y."""
    if max_width:
        # Wrap text to fit within max_width
        words = text.split()
        lines = []
        current = ""
        for word in words:
            test = f"{current} {word}".strip()
            bbox = draw.textbbox((0, 0), test, font=font)
            if bbox[2] - bbox[0] > max_width and current:
                lines.append(current)
                current = word
            else:
                current = test
        if current:
            lines.append(current)
    else:
        lines = text.split("\n")

    for line in lines:
        bbox = draw.textbbox((0, 0), line, font=font)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        x = (W - tw) // 2
        draw.text((x, y), line, font=font, fill=fill)
        y += int(th * line_spacing)
    return y


def text_left(draw, x, y, text, font, fill, line_spacing=1.5):
    """Draw single line left-aligned text, return bottom y."""
    bbox = draw.textbbox((0, 0), text, font=font)
    th = bbox[3] - bbox[1]
    draw.text((x, y), text, font=font, fill=fill)
    return y + int(th * line_spacing)


# --- Symbol drawers ---

def draw_architect(draw, cx, cy, s):
    half = s // 2
    box_size = s * 0.3
    x1, y1 = cx - half + s * 0.15, cy - half + s * 0.15
    draw.rectangle([x1, y1, x1 + box_size, y1 + box_size], outline=BLUE, width=3)
    x2, y2 = cx + half - s * 0.15 - box_size, cy + half - s * 0.15 - box_size
    draw.rectangle([x2, y2, x2 + box_size, y2 + box_size], outline=BLUE, width=3)
    draw.line([(x1 + box_size, y1 + box_size / 2), (x2, y2 + box_size / 2)], fill=BLUE, width=2)
    draw.line([(x1 + box_size / 2, y1 + box_size), (x2 + box_size / 2, y2)], fill=BLUE, width=2)


def draw_narrator(draw, cx, cy, s):
    top = cy - s * 0.35
    bot = cy + s * 0.35
    draw.line([(cx, top), (cx, bot)], fill=BLUE, width=3)
    for sign in [-1, 1]:
        points = []
        for i in range(20):
            t = i / 19.0
            y = top + t * (bot - top)
            x = cx + sign * s * 0.3 * math.sin(t * math.pi)
            points.append((x, y))
        for i in range(len(points) - 1):
            draw.line([points[i], points[i + 1]], fill=BLUE, width=2)
    r = s * 0.04
    draw.ellipse([cx - r, top - r * 2 - r, cx + r, top - r * 2 + r], outline=BLUE, width=2)


def draw_conductor(draw, cx, cy, s):
    for r_frac, w in [(0.08, 3), (0.2, 2), (0.32, 2)]:
        r = int(s * r_frac)
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=BLUE, width=w)
    for angle in range(0, 360, 45):
        rad = math.radians(angle)
        x1 = cx + s * 0.35 * math.cos(rad)
        y1 = cy + s * 0.35 * math.sin(rad)
        x2 = cx + s * 0.45 * math.cos(rad)
        y2 = cy + s * 0.45 * math.sin(rad)
        draw.line([(x1, y1), (x2, y2)], fill=BLUE, width=2)


def draw_cartographer(draw, cx, cy, s):
    stars = [
        (-0.25, -0.3), (0.25, -0.25), (0, 0),
        (-0.3, 0.12), (0.3, 0.18), (-0.06, 0.3), (0.18, 0.35)
    ]
    abs_stars = [(cx + dx * s, cy + dy * s) for dx, dy in stars]
    connections = [(0, 2), (2, 1), (2, 3), (2, 4), (3, 5), (4, 6)]
    for a, b in connections:
        draw.line([abs_stars[a], abs_stars[b]], fill=BLUE, width=2)
    for x, y in abs_stars:
        r = s * 0.03
        draw.ellipse([x - r, y - r, x + r, y + r], fill=BLUE)


def draw_alchemist(draw, cx, cy, s):
    r = int(s * 0.22)
    offsets = [(-s * 0.1, -s * 0.06), (s * 0.1, -s * 0.06), (0, s * 0.1)]
    for dx, dy in offsets:
        x, y = cx + dx, cy + dy
        draw.ellipse([x - r, y - r, x + r, y + r], outline=BLUE, width=3)
    cr = s * 0.04
    draw.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=BLUE)


SYMBOL_DRAWERS = {
    "architect": draw_architect,
    "narrator": draw_narrator,
    "conductor": draw_conductor,
    "cartographer": draw_cartographer,
    "alchemist": draw_alchemist,
}


def generate_card(key, data):
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    # Fonts - bigger to fill the space
    label_font = get_font(26)
    name_font = get_font(72, bold=True)
    tagline_font = get_italic_font(32)
    summary_font = get_font(28)
    roles_label_font = get_font(26)
    role_font = get_font(30)
    url_font = get_font(22)

    # "carte blanche" label
    y = 80
    y = text_centered(draw, y, "carte blanche", label_font, MUTED)

    # Symbol
    y += 15
    symbol_y = y + 90
    symbol_size = 200
    SYMBOL_DRAWERS[key](draw, W // 2, symbol_y, symbol_size)

    # Archetype name
    y = symbol_y + 120
    y = text_centered(draw, y, data["name"], name_font, WHITE)

    # Tagline
    y += 12
    y = text_centered(draw, y, f"\u201c{data['tagline']}\u201d", tagline_font, BLUE, max_width=W - MARGIN * 2)

    # Summary paragraph
    y += 30
    y = text_centered(draw, y, data["summary"], summary_font, MUTED, max_width=W - MARGIN * 2, line_spacing=1.7)

    # Divider line
    y += 35
    draw.line([(MARGIN, y), (W - MARGIN, y)], fill=(40, 40, 55), width=1)
    y += 35

    # Roles label
    y = text_left(draw, MARGIN, y, "roles that fit your hand", roles_label_font, BLUE)
    y += 15

    # Role bullets - evenly space them to fill remaining area
    url_y = H - 80
    remaining = url_y - y - 40  # space available for roles
    role_spacing = remaining / len(data["roles"])
    # Clamp so it doesn't get absurdly large
    role_spacing = min(role_spacing, 80)

    for role in data["roles"]:
        bullet_text = f"\u2022  {role}"
        bbox = draw.textbbox((0, 0), bullet_text, font=role_font)
        th = bbox[3] - bbox[1]
        draw.text((MARGIN, y), bullet_text, font=role_font, fill=WHITE)
        y += int(role_spacing)

    # URL at bottom
    text_centered(draw, H - 80, "carteblanche.careerhannah.com", url_font, MUTED)

    # Save
    path = os.path.join(OUTPUT_DIR, f"{key}.png")
    img.save(path, "PNG", quality=100)
    print(f"  saved {path}")


if __name__ == "__main__":
    print("Generating carousel images (1080x1350)...")
    for key, data in ARCHETYPES.items():
        generate_card(key, data)
    print(f"\nDone! {len(ARCHETYPES)} images in {OUTPUT_DIR}/")
