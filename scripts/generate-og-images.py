#!/usr/bin/env python3
"""
Generate Open Graph cards — 1200x630, one per case study, plus the site card.

Why generate rather than point og:image at a screenshot:

Social platforms crop to roughly 1.91:1 and scale hard. The old setup pointed
each case study at its raw hero file, which meant a 1500x1125 studio mockup or
a 1080x624 game capture got centre-cropped by LinkedIn into whatever happened
to be in the middle — usually not the part that reads. And several of those
files are 1-2MB, over the point where some scrapers give up fetching.

So each card is composed at exactly 1200x630: the product art bleeds off the
right edge where cropping does least damage, and the title and one line of
description live on the left in the site's own typefaces, at a size that
survives being shown as a 400px-wide thumbnail in a feed.

Run:  python3 scripts/generate-og-images.py
"""

import re

from PIL import Image, ImageDraw, ImageFont, ImageFilter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
OUT = PUB / "images" / "og"
# Fonts live in the repo now, not ~/Library/Fonts — card generation should
# not depend on what happens to be installed on one machine.
FONTS = ROOT / "scripts" / "fonts"

W, H = 1200, 630

# Pulled from the site's own tokens (src/index.css :root)
INK = (26, 21, 18)          # warm near-black, matches the site ground
INK_SOFT = (176, 162, 152)  # warm grey
WHITE = (255, 255, 255)
PRIMARY = (188, 72, 36)      # --md-sys-color-primary, hsl(14 68% 44%)
ACCENT = (198, 126, 42)      # warm amber, replaces the purple tertiary

DISPLAY = FONTS / "Fraunces-700.ttf"
BODY = FONTS / "IBMPlexSans-400.ttf"
LABEL = FONTS / "IBMPlexSans-600.ttf"


def font(path, size):
    return ImageFont.truetype(str(path), size)


def wrap(draw, text, fnt, max_w):
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = f"{cur} {w}".strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def backdrop():
    """Dark ground with two brand glows — the page's own palette, not a flat fill."""
    base = Image.new("RGB", (W, H), INK)
    glow = Image.new("RGB", (W, H), INK)
    g = ImageDraw.Draw(glow)
    g.ellipse([W * 0.44, -260, W * 1.18, 420], fill=PRIMARY)
    g.ellipse([-200, H * 0.52, 460, H * 1.5], fill=ACCENT)
    glow = glow.filter(ImageFilter.GaussianBlur(190))
    return Image.blend(base, glow, 0.42)


def cover(img, box_w, box_h):
    """Fill the box, cropping the overflow — never letterbox, never squash."""
    img = img.convert("RGB")
    scale = max(box_w / img.width, box_h / img.height)
    img = img.resize((max(1, round(img.width * scale)), max(1, round(img.height * scale))), Image.LANCZOS)
    left = (img.width - box_w) // 2
    # Bias to the top: UI screenshots carry their identity in the header/nav,
    # and a centre crop on a tall capture throws that away.
    top = min((img.height - box_h) // 2, round(img.height * 0.06))
    return img.crop((left, top, left + box_w, top + box_h))


def rounded(img, radius):
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, img.width - 1, img.height - 1], radius, fill=255)
    out = img.copy()
    out.putalpha(mask)
    return out


def subtitle(excerpt, budget=175):
    """Whole sentences, as many as the card's three lines hold.

    This used to be `excerpt.split(". ")[0]` -- the first full stop and
    nothing after it. That quietly broke every excerpt written as a setup
    and a payoff, which is most of them. Ten live cards shipped a subtitle
    that said the opposite of the post it linked to:

        designing-trust-into-ai   "Users do not lose trust when AI is wrong."
        trust-is-a-design-material "Products don't fail because they're wrong."
        solo-building-with-ai     "Not a course."

    The half carrying the meaning was always the second sentence. There was
    room for it the whole time -- the description block draws up to three
    four lines (~175 characters at 25px over 520px), and one sentence
    rarely filled two. Take sentences while they fit; never fewer than one.

    Four lines and not three: a 3-line title ends at y=372 and four
    description lines end at y=520, clear of the footer rule at y=538.
    """
    parts = re.split(r"(?<=[.?!])\s+", excerpt.strip())
    out = ""
    for p in parts:
        cand = f"{out} {p}".strip() if out else p
        if out and len(cand) > budget:
            break
        out = cand
    if out and not out.endswith((".", "?", "!")):
        out += "."
    return out


def card(title, desc, tag, art_path, out_name):
    canvas = backdrop()

    # ── product art, bleeding off the right edge ──────────────────────────
    art_w, art_h = 560, 470
    # Most art lives in public/; the blog covers resolved from an import live
    # in src/assets/, which is outside it.
    src = PUB / art_path.lstrip("/")
    if not src.exists():
        alt = ROOT / art_path.lstrip("/")
        if alt.exists():
            src = alt
    if src.exists():
        art = cover(Image.open(src), art_w, art_h)
        art = rounded(art, 18)
        shadow = Image.new("RGBA", (art_w + 80, art_h + 80), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).rounded_rectangle([40, 46, art_w + 40, art_h + 46], 18, fill=(0, 0, 0, 150))
        shadow = shadow.filter(ImageFilter.GaussianBlur(24))
        canvas.paste(shadow, (W - art_w - 40, 80), shadow)
        canvas.paste(art, (W - art_w - 0, 80), art)
    else:
        print(f"   ! missing art: {art_path}")

    d = ImageDraw.Draw(canvas)
    x, max_w = 72, 520

    # ── tag ───────────────────────────────────────────────────────────────
    f_tag = font(LABEL, 21)
    d.text((x, 92), tag.upper(), font=f_tag, fill=(168, 180, 232))

    # ── title, shrinking to fit rather than overflowing ────────────────────
    size, lines = 62, []
    while size >= 38:
        f_title = font(DISPLAY, size)
        lines = wrap(d, title, f_title, max_w)
        if len(lines) <= 3:
            break
        size -= 5
    y = 146
    for ln in lines:
        d.text((x, y), ln, font=f_title, fill=WHITE)
        y += round(size * 1.14)

    # ── description ───────────────────────────────────────────────────────
    f_desc = font(BODY, 25)
    y += 16
    for ln in wrap(d, desc, f_desc, max_w)[:4]:
        d.text((x, y), ln, font=f_desc, fill=INK_SOFT)
        y += 37

    # ── footer ────────────────────────────────────────────────────────────
    d.rectangle([x, H - 92, x + 46, H - 88], fill=PRIMARY)
    d.text((x, H - 72), "barskydesign.pro", font=font(LABEL, 23), fill=(206, 213, 232))

    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / out_name
    canvas.save(dest, "PNG", optimize=True)
    kb = dest.stat().st_size // 1024
    print(f"   {out_name:<34} {kb} KB")


CASE_STUDIES = [
    ("farmflow", "FarmFlow",
     "A farm that ran on email. Four roles, a request lifecycle, landscaping and reservations.",
     "Internal Tools", "/images/farmflow/card-hero.webp"),
    ("bz-essentials", "BZ Essentials",
     "An enterprise knowledge portal built from a client PRD. Region is a lens over the whole app.",
     "Enterprise", "/images/bz-essentials/card-hero.webp"),
    # "Ring Rival", spaced — the product's own <title> is "Ring Rival — Free
    # Mobile Boxing Game" (200, re-verified 2026-12-04), and shippedProducts.ts,
    # the homepage card and llms.txt all agree. Backlog item 24.
    # NOTE: this card is an orphan. /project/ring-rival 301s to the homepage —
    # the study was retired — so public/images/og/ring-rival.png is referenced
    # by no live route. Fixed here so a regeneration is correct, not because
    # anything serves it. See backlog item 46.
    ("ring-rival", "Ring Rival",
     "Console boxing feel on the mobile web. Built solo with AI as a co-builder.",
     "AI-Assisted Product", "/images/ringrival-now/card-poster.jpg"),
    ("catchbuddy", "CatchBuddy",
     "Same-day pickup sports, designed for trust from the safety layer up.",
     "Trust & Safety", "/images/catchbuddy-hero-landing.webp"),
    ("herbalink", "HerbaLink",
     "A booking platform where the real product is trust, not search.",
     "Health · Marketplace", "/images/herbalink/card-poster-home.jpg"),
    ("stips", "Stips",
     "Prediction markets you can actually read, where the price is the probability.",
     "Fintech UX", "/images/stips/card-poster-home.jpg"),
    ("business-management", "One System Instead of Six",
     "Invoicing, scheduling and tasks in one system, instead of five browser tabs.",
     "Enterprise \u00b7 Operations", "/images/business-management/hero-three-laptops.jpg"),
    ("dae-search", "DAE Search",
     "Enterprise search built around whether you can trust the data you found.",
     "Enterprise · Search", "/images/dae-search/hero.webp"),
    ("investor-loan-app", "Investor Loan Platform",
     "Replacing Excel as the system of record for multi-million-dollar loan deals.",
     "Enterprise · FinTech", "/images/investor-loan-app/card-poster-home.jpg"),
    ("fire-lion", "Fire Lion",
     "A canvas arcade game that runs in a phone browser with no install.",
     "Game Design", "/images/firelion-hero-title.webp"),
    ("splittime", "SplitTime",
     "Co-parenting logistics designed to lower the temperature, not raise it.",
     "Product Design", "/images/splittime/hero.webp"),
    ("crypto", "Gold2Crypto",
     "Turning a commodity trading flow into something a first-timer can follow.",
     "FinTech", "/images/crypto/hero.webp"),
    ("recast", "Recast",
     "Record once, send a link. Native capture on Mac and Android, one web library.",
     "Cross-Platform", "/images/recast/landing-hero.webp"),
    ("email-creation-ai", "ManuscriptRx",
     "AI-assisted pharma email built to survive a six-step regulated review.",
     "Pharma \u00b7 AI", "/images/emailai-screen1-content-planning.webp"),
]


# Static and service pages. The 2026-08 OG pass covered case studies and blog
# posts only, so these nine were still falling back to whatever hero image the
# page happened to use — including the 480x640 portrait headshot, which every
# share preview (LinkedIn, Slack, iMessage, X) letterboxed or centre-cropped,
# and which was identical across /about, /contact, /services and /store.
STATIC_PAGES = [
    ("page-about", "About Hiram Barsky",
     "15+ years designing and developing software in regulated industries.",
     "About", "/images/hiram-barsky-profile.webp"),
    ("page-contact", "Tell me what you are building",
     "SaaS, an app, or the internal tool nobody wants to touch. Remote, worldwide.",
     "Contact", "/images/herbalink/card-poster-home.jpg"),
    ("page-services", "What I design and develop",
     "SaaS, web apps, mobile apps and internal tools. One person, start to finish.",
     "Services", "/images/stips/card-poster-home.jpg"),
    ("page-projects", "Products I designed and built",
     "Case studies from 15+ years: the decisions, the trade-offs, and what I cut.",
     "Case Studies", "/images/ringrival-now/card-poster.jpg"),
    ("page-blog", "Designing and developing software",
     "Notes on AI-assisted workflow, design systems, and what shipping solo takes.",
     "Blog", "/images/dae-search/hero.webp"),
    ("page-store", "Design resources and templates",
     "Wireframe kits and UX templates pulled from my own product work.",
     "Store", "/images/herbalink/home-2026.webp"),
    ("service-ux-ui-design", "UX/UI Design",
     "Research through high-fidelity UI, and the design system that holds it together.",
     "Service", "/images/herbalink/home-2026.webp"),
    ("service-mobile-app-design", "Mobile App Design & Development",
     "iOS and Android app design, plus the build to go with it.",
     "Service", "/images/catchbuddy-hero-landing.webp"),
    ("service-web-development", "Web Development",
     "React and TypeScript web apps, built by the person who designed them.",
     "Service", "/images/dae-search/hero.webp"),
    # The four long-form service pages had no card at all and fell through to
    # site.png. Copy here is each page's own metaDescription from seoData.ts,
    # verbatim -- nothing written for the card. (2026-11-28)
    ("service-ai-product-design", "AI Product Design",
     "End-to-end design for AI-first products: the interaction model, the "
     "interface, and how the AI behaves when it’s confident, uncertain, or wrong.",
     "Service", "/images/dae-search/hero-explorer.webp"),
    ("service-design-systems", "Design Systems",
     "Design systems that survive contact with a real codebase: token "
     "architecture, component libraries built in React and TypeScript, and "
     "governance that holds.",
     "Service", "/images/bz-essentials/card-product.webp"),
    ("service-ux-strategy-research", "UX Strategy & Research",
     "Research and strategy that ends in a decision, not a deck: user research, "
     "journey mapping, and a roadmap tied to numbers a finance team will accept.",
     "Service", "/images/farmflow/card-hero.webp"),
    ("service-prototype-to-ship", "Prototype to Shipped v1",
     "From nothing to a live v1 in six to twelve weeks, designed and built by "
     "the same hands. Hard-scoped, and it ends in deployed software, not a "
     "handoff file.",
     "Service", "/images/recast/card-product.webp"),
]

def blog_posts():
    """
    Read the posts out of blogData.ts rather than restating them here.

    Duplicating twelve titles and excerpts into this script would guarantee
    they drift the first time a post is edited, and the failure is silent —
    the card keeps rendering, just with last month's headline on it.
    """

    src = (ROOT / "src" / "data" / "blogData.ts").read_text()
    posts, seen = [], set()
    for m in re.finditer(r"\bslug:\s*[`\"']([a-z0-9-]+)[`\"']", src):
        slug = m.group(1)
        if slug in seen:
            continue
        seen.add(slug)
        window = src[max(0, m.start() - 1600): m.start() + 1600]
        # Quote-aware: the old [^`"']+ class stopped at the first apostrophe, so
        # "How to Research When You Don't Have Users" rendered on the card as
        # "How to Research When You Don". Match to the matching delimiter and
        # allow the other quote characters inside.
        def field(name):
            m2 = re.search(r"%s:\s*([`\"'])((?:\\.|(?!\1).)*)\1" % name, window, re.S)
            if not m2:
                return None
            raw = m2.group(2)
            # \uXXXX must be decoded BEFORE the generic backslash strip below,
            # or `\u2019` loses its backslash and survives as the literal text
            # "u2019" — which is exactly what shipped onto the first run of
            # these cards: "Products donu2019t fail because theyu2019re wrong."
            # blogData.ts stores curly apostrophes as \u2019 escapes, so this
            # hit every title and excerpt containing an apostrophe.
            raw = re.sub(r"\\u([0-9a-fA-F]{4})", lambda u: chr(int(u.group(1), 16)), raw)
            return re.sub(r"\\(.)", r"\1", raw).strip()
        title = field("title")
        excerpt = field("excerpt")
        art = re.search(r"coverImage:\s*[`\"']([^`\"']+)", window)
        art_path = art.group(1) if art else None
        if art_path is None:
            # Six posts point coverImage at an imported identifier rather than a
            # string path, so the regex above saw nothing and the post was
            # skipped — which is why /blog/case-study-writing and five others
            # shipped an og:image that 404s. Resolve the import to its file.
            ident = re.search(r"coverImage:\s*([A-Za-z_$][\w$]*)", window)
            if ident:
                imp = re.search(
                    r"import\s+%s\s+from\s+[`\"']([^`\"']+)[`\"']" % re.escape(ident.group(1)), src)
                if imp:
                    art_path = imp.group(1).replace("@/", "src/")
        if not (title and art_path):
            print(f"   ! skipping {slug}: no title or cover in blogData.ts")
            continue
        posts.append((slug, title, excerpt or "", art_path))
    return posts


if __name__ == "__main__":
    print("Case study cards:")
    for slug, title, desc, tag, art in CASE_STUDIES:
        card(title, desc, tag, art, f"{slug}.png")

    print("Static & service page cards:")
    for slug, title, desc, tag, art in STATIC_PAGES:
        card(title, desc, tag, art, f"{slug}.png")

    print("Blog cards:")
    for slug, title, excerpt, art_path in blog_posts():
        card(title, subtitle(excerpt), "Writing", art_path, f"blog-{slug}.png")

    print("Site card:")
    card("I design AI-first products that ship.",
         "Lead Product & AI Designer. 15+ years in regulated enterprise software.",
         "Hiram Barsky",
         "/images/hiram-barsky-profile.webp",
         "site.png")
