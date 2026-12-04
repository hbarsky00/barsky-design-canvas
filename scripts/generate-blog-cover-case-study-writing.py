#!/usr/bin/env python3
"""
Compose the cover for /blog/case-study-writing.

Why this exists (2026-12-03): the previous cover,
src/assets/blog-case-study-writing.jpg, was an AI-generated grid of mock
websites whose text was garbled and whose lower-left panel contained a nude
figure. It shipped at the top of the post and, because the OG card is built
from the cover, inside the LinkedIn/X share card as well.

Most covers on this site are real photography, which cannot be sourced from
here. So this one is typographic and made from the post's OWN excerpt — not a
restatement of its headline, which would say nothing a reader cannot already
see. The post argues that case studies describe a process and never say what
was at stake; the cover shows exactly that, with the process struck out.

Fonts and colours come from scripts/fonts and the site's tokens, the same
source generate-og-images.py uses, so it sits in the same family as the rest
of the generated art.

Run:  python3 scripts/generate-blog-cover-case-study-writing.py
"""

from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"
OUT = ROOT / "src" / "assets" / "blog-case-study-writing.jpg"

W, H = 1400, 788

# Site tokens (src/index.css :root), same values generate-og-images.py uses.
PAPER = (246, 241, 236)      # warm paper ground — the site has no dark theme
INK = (26, 21, 18)           # warm near-black
INK_SOFT = (160, 146, 136)   # warm grey
PRIMARY = (188, 72, 36)      # --md-sys-color-primary

DISPLAY = FONTS / "Fraunces-700.ttf"
LABEL = FONTS / "IBMPlexSans-600.ttf"

STRUCK = "Discover.  Define.  Design.  Deliver."
POINT = "What was actually at stake."
EYEBROW = "EVERY PORTFOLIO CASE STUDY"


def font(path, size):
    return ImageFont.truetype(str(path), size)


def fit(draw, text, path, max_w, start):
    """Largest size at which `text` fits `max_w` on one line."""
    size = start
    while size > 12 and draw.textlength(text, font=font(path, size)) > max_w:
        size -= 2
    return font(path, size)


def track(draw, xy, text, fnt, fill, spacing):
    """Letter-spaced run — PIL has no tracking of its own."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + spacing
    return x


img = Image.new("RGB", (W, H), PAPER)
d = ImageDraw.Draw(img)

# Centre-aligned inside a narrow measure, and that is a constraint rather than
# a taste: generate-og-images.py crops the cover to 560x470 to bleed it off the
# right edge of the share card. At this image's 16:9 that keeps a 938px-wide
# window through the middle — a full-width composition came back clipped
# mid-syllable ("...eover. Define. Design. Deliv..."). SAFE is that window less
# a margin on each side, so the share card crops to a whole thought with air
# around it rather than to text jammed against both edges.
SAFE = 780
CX = W // 2

f_eyebrow = font(LABEL, 25)
f_struck = fit(d, STRUCK, DISPLAY, SAFE, 60)
f_point = fit(d, POINT, DISPLAY, SAFE, 86)

h_rule, gap_rule = 5, 54
h_eyebrow, gap_1 = 30, 64
h_struck = d.textbbox((0, 0), STRUCK, font=f_struck)[3]
gap_2 = 70
h_point = d.textbbox((0, 0), POINT, font=f_point)[3]

block = h_rule + gap_rule + h_eyebrow + gap_1 + h_struck + gap_2 + h_point
y = (H - block) // 2 - 14    # optical lift: the eye reads centre as slightly high

# A single hairline in the site's primary. Restraint on purpose: the image this
# replaces failed by having far too much in it.
d.rectangle([CX - 43, y, CX + 43, y + h_rule], fill=PRIMARY)
y += h_rule + gap_rule

w_eyebrow = sum(d.textlength(c, font=f_eyebrow) + 3.2 for c in EYEBROW) - 3.2
track(d, (CX - w_eyebrow / 2, y), EYEBROW, f_eyebrow, INK_SOFT, 3.2)
y += h_eyebrow + gap_1

# The process, struck through. Grey, so it reads as the thing being dismissed.
w_struck = d.textlength(STRUCK, font=f_struck)
d.text((CX - w_struck / 2, y), STRUCK, font=f_struck, fill=INK_SOFT)
sb = d.textbbox((CX - w_struck / 2, y), STRUCK, font=f_struck)
mid = (sb[1] + sb[3]) // 2
d.rectangle([sb[0] - 10, mid - 3, sb[2] + 10, mid + 2], fill=PRIMARY)
y = sb[3] + gap_2

# The point, in ink, at the size the eye lands on first.
w_point = d.textlength(POINT, font=f_point)
d.text((CX - w_point / 2, y), POINT, font=f_point, fill=INK)

img.save(OUT, "JPEG", quality=92, optimize=True)
print(f"wrote {OUT.relative_to(ROOT)}  {img.size}")
