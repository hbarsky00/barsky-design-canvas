#!/usr/bin/env python3
"""
Compose a typographic blog cover.

Covers are keyed by slug in COVERS below. Each is three lines: an eyebrow, a
struck-through line (the thing being dismissed), and the point. Run with a slug
to build one, or with no argument to build them all.

Why this exists (2026-12-03): the first one replaced a cover,
src/assets/blog-case-study-writing.jpg, was an AI-generated grid of mock
websites whose text was garbled and whose lower-left panel contained a nude
figure. It shipped at the top of the post and, because the OG card is built
from the cover, inside the LinkedIn/X share card as well.

Most covers on this site are real photography, which cannot be sourced from
here. So these are typographic and made from the post's OWN argument — not a
restatement of its headline, which would say nothing a reader cannot already
see.

Fonts and colours come from scripts/fonts and the site's tokens, the same
source generate-og-images.py uses, so it sits in the same family as the rest
of the generated art.

Run:  python3 scripts/generate-blog-cover.py [slug]
"""

from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "scripts" / "fonts"

# slug -> (output path relative to ROOT, eyebrow, struck line, the point)
COVERS = {
    "case-study-writing": (
        "src/assets/blog-case-study-writing.jpg",
        "EVERY PORTFOLIO CASE STUDY",
        "Discover.  Define.  Design.  Deliver.",
        "What was actually at stake.",
    ),
    "a-passing-check-is-a-claim": (
        "public/blog/a-passing-check-is-a-claim-cover.jpg",
        "WHAT THE GREEN CHECK MEANS",
        "The thing works.",
        "The check did not object.",
    ),

    # --- 2026-12-04, on Hiram's "fix them all" (backlog items 33/34) --------
    # Nine covers with AI-garbled text baked in, replaced in place so no import
    # changes. Each line below is drawn from that post's OWN title or excerpt;
    # nothing here is a new claim. Every one of the nine was opened and read
    # before being listed — the note describing them had one miscategorised
    # (ai-prototype-weekend was filed as "clean but generic"; its laptop screen
    # is gibberish too).
    "prompt-engineering-for-designers": (
        "src/assets/blog/prompt-engineering-cover.jpg",
        "WHAT A PROMPT ACTUALLY IS",
        "Make it look better.",
        "The brief you'd hand a person.",
    ),
    "chatgpt-vs-claude-vs-gemini-for-ux": (
        "src/assets/blog/ai-model-comparison-cover.jpg",
        "CHATGPT  ·  CLAUDE  ·  GEMINI",
        "Which one is best?",
        "Which one for this hour.",
    ),
    "designing-trust-into-ai": (
        "src/assets/blog/ai-trust-cover.jpg",
        "WHERE TRUST ACTUALLY BREAKS",
        "The model was wrong.",
        "It was wrong and sounded sure.",
    ),
    "designing-ai-native-interfaces": (
        "src/assets/blog/ai-native-interfaces-cover.jpg",
        "PATTERNS BEYOND THE CHATBOX",
        "Add a chat bubble.",
        "The iframe of the AI era.",
    ),
    "figma-to-production-with-ai": (
        "src/assets/blog/figma-to-production-cover.jpg",
        "FIGMA TO PRODUCTION",
        "Then hand it to engineering.",
        "Same hands, straight to live.",
    ),
    "ai-powered-prototype-weekend": (
        "src/assets/blog/ai-prototype-weekend-cover.jpg",
        "IDEA TO WORKING PROTOTYPE",
        "Someday, when there is time.",
        "A weekend, and a URL.",
    ),
    "wireframes-to-wow-visual-hierarchy": (
        "src/assets/blog-visual-hierarchy.jpg",
        "WHAT GENERATED LAYOUTS MISS",
        "Clean, balanced, consistent.",
        "Nothing is more important.",
    ),
    "design-systems-that-get-used": (
        "src/assets/blog-design-systems.jpg",
        "YOUR SYSTEM'S SECOND READER",
        "Written for the developer.",
        "A model reads it too.",
    ),
    "ai-enhanced-ux-designer-future": (
        "src/assets/blog-ai-in-design.jpg",
        "AN HONEST INVENTORY",
        "AI will change everything.",
        "Here is my actual week.",
    ),

    # --- the last three, 2026-12-04 ---------------------------------------
    # These three had no garbled text and were left alone in the first pass
    # for that reason: generic is taste, gibberish is a defect. Hiram asked
    # for them too, so the whole set of twelve is now typographic and drawn
    # from the posts rather than three stock scenes and nine AI collages.
    # What they were: a flat purple illustration of someone at a screen, a
    # flat illustration of two people with laptops, and a stock photo of a
    # man holding a tablet in an office.
    "learning-ai-design-with-claude": (
        "src/assets/blog/ai-claude-starter-cover.jpg",
        "ZERO TO SHIPPING WITH CLAUDE",
        "A tool you open when stuck.",
        "A daily thinking partner.",
    ),
    "user-research-shoestring-budget": (
        "src/assets/blog-user-research-budget.jpg",
        "RESEARCH WITH NO BUDGET",
        "We cannot afford research.",
        "The substitute costs more.",
    ),
    "finding-first-ux-job-guide": (
        "src/assets/blog-finding-ux-job.jpg",
        "THE TAKE-HOME TEST",
        "Send us a sample project.",
        "The artefact proves nothing.",
    ),
}

W, H = 1400, 788

# Site tokens (src/index.css :root), same values generate-og-images.py uses.
PAPER = (246, 241, 236)      # warm paper ground — the site has no dark theme
INK = (26, 21, 18)           # warm near-black
INK_SOFT = (160, 146, 136)   # warm grey
PRIMARY = (188, 72, 36)      # --md-sys-color-primary

DISPLAY = FONTS / "Fraunces-700.ttf"
LABEL = FONTS / "IBMPlexSans-600.ttf"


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


def compose(out_rel, EYEBROW, STRUCK, POINT):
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

    out = ROOT / out_rel
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, "JPEG", quality=92, optimize=True)
    print(f"wrote {out_rel}  {img.size}")


if __name__ == "__main__":
    wanted = sys.argv[1:] or list(COVERS)
    for slug in wanted:
        if slug not in COVERS:
            raise SystemExit(f"unknown slug {slug!r}; known: {', '.join(COVERS)}")
        compose(*COVERS[slug])
