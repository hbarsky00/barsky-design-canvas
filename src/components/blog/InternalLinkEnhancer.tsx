import React from 'react';
import { Link } from 'react-router-dom';
import { useImageMaximizer } from '@/context/ImageMaximizerContext';
import { blogPosts } from '@/data/blogData';
import { services } from '@/data/servicesDetail';
import { SERVICE_PAGES } from '@/data/serviceContent';
import { sanitizeHtml } from '@/utils/htmlSanitizer';
import { withResponsiveImages } from '@/utils/responsiveImage';

interface InternalLinkEnhancerProps {
  content: string;
  currentSlug: string;
}

interface LinkRule {
  /** Phrases to look for in the post body, matched case-insensitively. */
  phrases: string[];
  /** A blog post slug. The link resolves to `/blog/<targetSlug>`. */
  targetSlug?: string;
  /**
   * A service page slug, for a rule that points at a commercial page rather
   * than at another post. Resolves to `/services/<serviceSlug>`.
   *
   * Added 2026-12-13. Until then every rule in this file could only point at
   * another blog post, so the content layer was structurally incapable of
   * linking to anything that sells. Measured that day inside `<main>` across
   * all 68 prerendered bodies: **all seven service detail pages had zero
   * inbound links from any of the 50 posts**, and the only service link in
   * the blog at all was the generic `/services` hub, on 19 of them. 27 of 50
   * posts linked to neither a service page nor a case study.
   *
   * That is the same audience problem the 2026-11-17 note below describes,
   * one layer further down. It was fixed there by re-pointing rules at
   * buyer-facing *posts*, which was as far as the type allowed — so the link
   * graph still argued this is a site that publishes about design rather than
   * one you hire.
   */
  serviceSlug?: string;
}

/** Exactly one of `targetSlug` / `serviceSlug` decides where a rule points. */
const hrefFor = (rule: LinkRule): string =>
  rule.serviceSlug ? `/services/${rule.serviceSlug}` : `/blog/${rule.targetSlug}`;

/** What a rule occupies, for the once-per-post check. */
const destinationOf = (rule: LinkRule): string => rule.serviceSlug ?? rule.targetSlug ?? '';

/**
 * The tooltip, read from the post the link points at.
 *
 * Each rule used to carry its own hard-coded `title` string. Four of the
 * twelve disagreed with the post they pointed at when this was checked on
 * 2026-12-04 — `design-for-the-approval-gates` was missing the second half of
 * its title ("— Not the AI"), `built-product-without-real-data` had the wrong
 * case, and two were simply wrong. Nothing had changed the posts; the copies
 * here were just never re-read after the titles were edited, and no gate can
 * see it, because a hard-coded string beside live data is valid TypeScript
 * forever.
 *
 * So there is no copy any more. `blogPosts` was already imported in this file
 * for `RelatedPosts`, which is the whole fix: ask the data.
 *
 * Quotes are escaped because the value now comes from authored content rather
 * than from a curated literal, and one double quote in a post title would
 * otherwise close the attribute early.
 */
const tooltipFor = (rule: LinkRule): string => {
  const title = rule.serviceSlug
    ? serviceTitle(rule.serviceSlug)
    : (blogPosts.find((p) => p.slug === rule.targetSlug)?.title ?? '');
  return title.replace(/"/g, '&quot;');
};

/**
 * The <h1> of a service page, asked of the data rather than copied — the same
 * rule as the posts above, and for the same reason.
 *
 * The seven /services/* routes are rendered from TWO sources, which is a trap
 * worth stating rather than rediscovering: `servicesDetail.services` holds the
 * four ServiceLongform pages (ai-product-design, design-systems,
 * ux-strategy-research, prototype-to-ship) and `SERVICE_PAGES` holds the three
 * ServiceDetail ones (ux-ui-design, mobile-app-design, web-development), keyed
 * by full path. A lookup against either one alone silently returns '' for the
 * other three, which is a tooltip-less link rather than a build error.
 */
const serviceTitle = (slug: string): string =>
  services.find((s) => s.slug === slug)?.title ??
  SERVICE_PAGES[`/services/${slug}`]?.title ??
  '';

/**
 * Internal linking rules.
 *
 * Rewritten 2026-11-17 after finding two things wrong with this file, both
 * live on every blog post.
 *
 * **1. It was rewriting Hiram's sentences.** The old implementation replaced
 * the matched keyword with a different `anchorText` phrase. The rule for the
 * keyword "AI" carried `anchorText: 'designing and building products'`, so this
 * sentence shipped on /blog/the-work-is-deleting-not-generating:
 *
 *     "...the parts designing and building products genuinely couldn't do,
 *      is in the Ring-Rival case study."
 *
 * He wrote "the parts AI genuinely couldn't do". A linker is not allowed to
 * edit prose, and this one was doing it silently, on published pages, wherever
 * a one-word keyword happened to land mid-sentence. The injector below now
 * wraps the matched text and changes nothing.
 *
 * **2. Every rule pointed at a post written for designers** — portfolios, the
 * UX job search, a designer's AI career, research methods. So a founder
 * reading "Why Enterprise Tools Lose to Excel" was handed three links into
 * design-career content, and the internal link graph — which is a strong
 * signal about what a site is *about* — argued the site was for designers.
 * That is the same audience problem as the /blog index, one layer down.
 *
 * Rules are now ordered buyer-facing first, and only three are injected per
 * post, so the top of this list is what most posts get.
 *
 * Phrases are multi-word and specific on purpose. Single common words ("AI",
 * "research", "career") matched almost every post and produced links that
 * carried no meaning even when they did not mangle the sentence.
 */
const getLinkingRules = (): LinkRule[] => [
  /* Commercial destinations, added 2026-12-13. See `serviceSlug` above for the
     measurement that prompted them: seven service pages, zero inbound links
     from fifty posts.

     Placed first because the file's own ordering principle is buyer-facing
     first, and a service page is the most buyer-facing destination there is.
     This does NOT starve the rules below it: `maxLinksPerPost` is 3, and the
     same measurement found 24 of 50 posts receiving zero links and not one
     post at the cap, because every phrase here is deliberately narrow. The
     delta was measured after the change rather than argued — see the run log.

     Each phrase is one the TARGET PAGE already uses about itself, so the link
     text and the destination say the same thing:
       - /services/prototype-to-ship opens "I don't hand off a static file"
         and its first problem bullet is "The last agency delivered a
         beautiful Figma file".
       - /services/web-development is the page about building a front end for
         a product that already exists.
     "handoff" is deliberately NOT used here: it already belongs to the
     `one-person-or-a-team` rule below, and a phrase taken by two rules just
     means the first one wins silently. */
  {
    phrases: ['Figma file'],
    serviceSlug: 'prototype-to-ship'
  },
  {
    phrases: ['front end', 'frontend'],
    serviceSlug: 'web-development'
  },
  {
    phrases: ['replace Excel', 'spreadsheet', 'Excel'],
    targetSlug: 'why-enterprise-tools-lose-to-excel'
  },
  {
    phrases: ['approval chain', 'compliance review', 'regulated'],
    targetSlug: 'design-for-the-approval-gates'
  },
  {
    phrases: ['the demo', 'a demo', 'happy path'],
    targetSlug: 'demo-works-shipping-is-different'
  },
  {
    phrases: ['hire a designer', 'hiring a team', 'an agency', 'handoff'],
    targetSlug: 'one-person-or-a-team'
  },
  {
    phrases: ['cold start', 'before you have the data'],
    targetSlug: 'built-product-without-real-data'
  },
  {
    phrases: ['scope discipline', 'what not to ship', 'prioritisation'],
    targetSlug: 'scope-discipline-when-building-is-cheap'
  },
  {
    phrases: ['trust and safety', 'trust & safety'],
    targetSlug: 'designing-for-trust-when-the-product-is-the-risk'
  },
  /* Added 2026-12-04, from Search Console rather than from judgement — the
     first time this file has had data behind it.

     Over the last 90 days the site drew ~1,000 impressions and 10 clicks.
     **One post took 462 of those impressions, 46% of the whole site's search
     footprint**: /blog/designing-ai-native-interfaces, at average position
     51.7. Google has elected it, unprompted, for twelve distinct queries —
     "ai interface design" (58), "ai interfaces" (36), "ai-native ui" (15),
     "ai native ui" (14), "beautiful ui for ai native interfaces" (11),
     "ai native interface" (9), "ai-native design" (9), and five more — 175
     impressions across the cluster, every one of them answered by that single
     URL. `what-is-an-ai-first-product-designer` owns the hiring end of the
     same cluster: "ai product designer" (21), "ai first designer" (7),
     "ai first design" (5).

     I checked for cannibalisation first, because that is the usual reason a
     relevant page sits on page 5, and it is NOT the problem here: query ×
     page shows exactly one URL per query, so Google has already consolidated
     the cluster on its own. The problem is only position.

     And these two pages had **one inbound internal link each**, measured
     inside `<main>` across all 68 prerendered bodies — while nine posts that
     draw no measurable impressions at all had thirteen to fifteen. The link
     graph was arguing for the pages nobody searches for.

     Nothing is displaced to fix that. `maxLinksPerPost` is 3 and the nine
     rules above it were using **26 of 150 slots**: 24 of 50 posts received
     zero links and not one post was at the cap, because the phrases are
     deliberately narrow (see the 2026-11-17 note). These rules go in the
     buyer-facing block because that is what they are — somebody searching
     "ai product designer" is hiring one — and they fill empty slots. */
  {
    phrases: ['AI-native', 'chatbox', 'AI interface', 'AI feature'],
    targetSlug: 'designing-ai-native-interfaces'
  },
  {
    phrases: ['AI-first product designer', 'AI product design', 'AI product'],
    targetSlug: 'what-is-an-ai-first-product-designer'
  },
  {
    phrases: ['which model', 'ChatGPT'],
    targetSlug: 'chatgpt-vs-claude-vs-gemini-for-ux'
  },
  // Cross-audience: a design system is a thing both a buyer and a practitioner
  // ask about, so this one stays.
  {
    phrases: ['design system'],
    targetSlug: 'design-systems-that-get-used'
  },
  // Practitioner-facing, kept last so it only fires on posts that matched
  // nothing above.
  {
    phrases: ['user research', 'usability testing'],
    targetSlug: 'user-research-shoestring-budget'
  }
];

/** Escape a phrase for safe use inside a RegExp. */
const escapeRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Enhanced content with strategic internal links for SEO
 */
export const InternalLinkEnhancer: React.FC<InternalLinkEnhancerProps> = ({ 
  content, 
  currentSlug 
}) => {
  const linkingRules = getLinkingRules();
  
  // Don't link to the current article. A service rule has no targetSlug, so it
  // can never match currentSlug and is never filtered out here.
  const availableRules = linkingRules.filter(rule => rule.targetSlug !== currentSlug);
  
  const enhanceContentWithLinks = (htmlContent: string): string => {
    let enhancedContent = htmlContent;
    let linksAdded = 0;
    const maxLinksPerPost = 3; // 2-3 internal links per post is plenty.

    const usedSlugs = new Set<string>();

    for (const rule of availableRules) {
      if (linksAdded >= maxLinksPerPost) break;
      if (usedSlugs.has(destinationOf(rule))) continue;

      for (const phrase of rule.phrases) {
        // Match the phrase only in body text: not inside an existing anchor,
        // not inside a tag, and not inside an attribute value. The negative
        // lookahead for `</a>` without an intervening `<` is what keeps it out
        // of link text that is already there.
        const phraseRegex = new RegExp(
          `\\b(${escapeRe(phrase)})\\b(?![^<]*</a>)(?![^<>]*>)`,
          'i'
        );

        if (!phraseRegex.test(enhancedContent)) continue;

        // `$1` — the author's own words become the link text. The previous
        // version substituted a different phrase here, which silently rewrote
        // published sentences. Never do that again: a linker links, it does
        // not edit.
        enhancedContent = enhancedContent.replace(
          phraseRegex,
          `<a href="${hrefFor(rule)}" class="text-primary hover:text-primary/80 underline underline-offset-2 transition-colors duration-200" title="${tooltipFor(rule)}" rel="internal">$1</a>`
        );

        usedSlugs.add(destinationOf(rule));
        linksAdded++;
        break;
      }
    }

    return enhancedContent;
  };
  
  const enhancedContent = enhanceContentWithLinks(content);

  /* Adds srcset/sizes to the body images, which are hand-written <img> tags
     inside the `content` template strings in blogData.ts — 58 of them across
     the 50 posts, every one serving a 1400-1600px original into a prose
     column measured at 279px on a phone and never wider than 509px anywhere.
     Done here rather than in blogData.ts on purpose: an automated edit inside
     50 published post bodies is the exact move that produced the linker bug
     documented at the top of this file. This one cannot reach a character of
     body copy — it only ever inserts two attributes inside an <img> start
     tag. Runs after the linker, which only adds <a> wrappers, and before the
     sanitizer, whose ALLOWED_ATTR already permits both attributes. */
  const withImages = withResponsiveImages(enhancedContent);

  // Sanitize HTML to prevent XSS attacks
  const sanitizedContent = sanitizeHtml(withImages);
  
  /* Opens the inline body figures in the same lightbox the case studies use.
     Backlog item 68's narrow version, and only that version: the figures
     inside this container, never the cover.

     Scoping does the excluding. The cover is rendered in BlogPost.tsx,
     outside this div, so a listener bound to `ref.current` cannot reach it —
     there is no cover predicate to get wrong, and a future layout change
     cannot accidentally bring it into scope without moving it inside this
     component.

     Why the figures and not the covers, per item 68: a cover is editorial
     furniture and a body figure is evidence — on the top search page it is a
     1280px screenshot of inline AI suggestions painted at roughly a quarter
     of that on a phone. A reader leans in to read that one.

     Attributes are attached in an effect rather than written into blogData.ts
     because an automated edit inside 50 published post bodies is the move
     that produced the linker bug documented at the top of this file. This
     never touches a character of body copy: it sets attributes on <img>
     elements and binds two listeners.

     One delegated click and one delegated keydown on the container, not 58
     sets — and `src` rather than `currentSrc` is passed to the lightbox on
     purpose, because `src` is still the full-size original here while
     `currentSrc` is whichever smaller copy `withResponsiveImages` picked for
     the column. Opening the lightbox on the small copy is the bug that would
     make this change pointless. */
  const { maximizeImage } = useImageMaximizer();
  const bodyRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = bodyRef.current;
    if (!root) return;

    const figureImages = () =>
      Array.from(root.querySelectorAll<HTMLImageElement>('figure img'));

    for (const img of figureImages()) {
      img.setAttribute('role', 'button');
      img.setAttribute('tabindex', '0');
      const alt = img.getAttribute('alt')?.trim();
      img.setAttribute('aria-label', alt ? `View ${alt} full size` : 'View image full size');
      img.style.cursor = 'zoom-in';
    }

    const open = (img: HTMLImageElement) => {
      // The full-size original, not the responsive copy on screen.
      const full = img.getAttribute('src');
      if (!full) return;
      const caption = img.closest('figure')?.querySelector('figcaption')?.textContent?.trim();
      const list = figureImages()
        .map((i) => i.getAttribute('src'))
        .filter((srcValue): srcValue is string => !!srcValue);
      maximizeImage(full, caption || img.getAttribute('alt') || '', list, list.indexOf(full));
    };

    const asFigureImage = (target: EventTarget | null) => {
      if (!(target instanceof HTMLImageElement)) return null;
      return target.closest('figure') ? target : null;
    };

    const onClick = (event: MouseEvent) => {
      const img = asFigureImage(event.target);
      if (img) open(img);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const img = asFigureImage(event.target);
      if (!img) return;
      event.preventDefault(); // Space would scroll the article instead.
      open(img);
    };

    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKeyDown);
    return () => {
      root.removeEventListener('click', onClick);
      root.removeEventListener('keydown', onKeyDown);
    };
  }, [sanitizedContent, maximizeImage]);

  return (
    <div 
      ref={bodyRef}
      className="prose max-w-none"
      dangerouslySetInnerHTML={{ __html: sanitizedContent }}
    />
  );
};

/**
 * Related posts section for end of articles
 */
interface RelatedPostsProps {
  currentSlug: string;
  maxPosts?: number;
}

export const RelatedPosts: React.FC<RelatedPostsProps> = ({ 
  currentSlug, 
  maxPosts = 3 
}) => {
  const currentPost = blogPosts.find(post => post.slug === currentSlug);
  if (!currentPost) return null;
  
  // Find related posts based on shared tags
  const relatedPosts = blogPosts
    .filter(post => post.slug !== currentSlug)
    .map(post => ({
      ...post,
      sharedTags: post.tags.filter(tag => currentPost.tags.includes(tag)).length
    }))
    .sort((a, b) => b.sharedTags - a.sharedTags)
    .slice(0, maxPosts);
  
  if (relatedPosts.length === 0) return null;
  
  return (
    <section className="mt-12 pt-8 border-t border-gray-200">
      <h3 className="heading-subsection text-gray-900 mb-6">
        Related articles
      </h3>
      
      {/* One column: this sits inside the reading measure, about 500px wide,
          where three columns left ~100px of text and cut every title short. */}
      <div className="grid gap-4">
        {relatedPosts.map((post) => (
          <article 
            key={post.id}
            className="bg-gray-50 rounded-lg p-5 hover:bg-gray-100 transition-colors duration-200"
          >
            <h4 className="heading-medium text-lg leading-snug text-gray-900 mb-2">
              {post.title}
            </h4>
            
            <p className="text-gray-600 mb-3 line-clamp-2 text-sm">
              {post.excerpt}
            </p>
            
            <div className="flex flex-wrap gap-x-4 gap-y-1 mb-1">
              {post.tags.slice(0, 2).map((tag) => (
                <span 
                  key={tag}
                  className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            {/* Was a 17px-tall inline link — the only tappable thing in the
                whole card, and the only way onward from the end of a post.
                BlogPreview's identical link was given min-h-[44px] already;
                this sibling was missed. */}
            <Link 
              to={`/blog/${post.slug}`}
              className="inline-flex min-h-[44px] items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-200"
              title={`Read more about ${post.title}`}
            >
              Read More<span className="sr-only">: {post.title}</span> →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

export default InternalLinkEnhancer;