import { SEO_CONSTANTS } from "@/utils/seoConstants";
import { SEOInput } from "@/utils/seo/seoBuilder";

// Static page SEO data
export const STATIC_PAGE_SEO: Record<string, Partial<SEOInput>> = {
  // 2026-11-17. The old pair was 'UX Designer Portfolio — Hiram Barsky, Product
  // Designer' over 'Senior UX designer portfolio with case studies in AI,
  // fintech, healthcare, and cyber — showing measurable user outcomes and
  // product design impact.'
  //
  // That is the headline and the snippet Google shows for the homepage, and it
  // was selecting the wrong reader twice. "Portfolio" is a word designers and
  // recruiters search; a founder with a product does not look for one. "Senior
  // UX designer" is a job-seeker's self-description, not a vendor's. And
  // "measurable user outcomes and product design impact" says nothing anyone
  // can act on — it is the kind of line that is true of every design site.
  //
  // Which is the answer to the question Hiram asked on 2026-11-16: why the only
  // inbound is other designers. The corpus is addressed to the profession and
  // so was the one line in search results.
  //
  // The replacement is the settled positioning verbatim, names the artefacts a
  // buyer would recognise, and matches `jobTitle` and `hasOccupation.name` in
  // the Person schema so the entity says one thing everywhere.
  '/': {
    kind: 'home',
    title: 'Hiram Barsky — Product Designer & Front-End Developer',
    description: 'One person who designs and builds SaaS, web apps and internal tools — from product design through the React front end, database and launch. 15+ years.',
    image: SEO_CONSTANTS.DEFAULT_PROFILE_IMAGE
  },
  '/projects': {
    kind: 'page',
    title: 'UX Case Studies & Product Design Portfolio — Barsky Design',
    description: 'Explore UX case studies in healthcare, fintech, co-parenting, and AI platforms — measurable impact, user outcomes, and strategic design thinking.',
    image: 'https://barskydesign.pro/images/og/page-projects.png'
  },
  // The four long-form service pages carried over from barsky.design. This
  // table is the ONLY source of their <head> title and description --
  // servicesDetail.ts carries the page body, not the metadata. It used to
  // carry dead metaTitle/metaDescription fields that this comment pointed
  // at; they fed nothing and disagreed with what shipped, so they were
  // deleted 2026-11-29. `entityName`, not `title`, is what Service.name reads.
  '/services/ai-product-design': {
    kind: 'service',
    entityName: 'AI Product Design',
    title: 'AI Product Design for AI-First Products | Barsky Design',
    description: 'End-to-end design for AI-first products: the interaction model, the interface, and how the AI behaves when it’s confident, uncertain, or wrong.',
    image: 'https://barskydesign.pro/images/og/service-ai-product-design.png'
  },
  '/services/design-systems': {
    kind: 'service',
    entityName: 'Design Systems',
    title: 'Design Systems in React & TypeScript | Barsky Design',
    description: 'Design systems that survive contact with a real codebase: token architecture, component libraries built in React and TypeScript, and governance that holds.',
    image: 'https://barskydesign.pro/images/og/service-design-systems.png'
  },
  '/services/ux-strategy-research': {
    kind: 'service',
    entityName: 'UX Strategy & Research',
    title: 'UX Strategy, Research & Journey Mapping | Barsky Design',
    description: 'Research and strategy that ends in a decision, not a deck: user research, journey mapping, and a roadmap tied to numbers a finance team will accept.',
    image: 'https://barskydesign.pro/images/og/service-ux-strategy-research.png'
  },
  '/services/prototype-to-ship': {
    kind: 'service',
    entityName: 'Prototype to Ship',
    title: 'Prototype to Shipped v1 in 6–12 Weeks | Barsky Design',
    description: 'From nothing to a live v1 in six to twelve weeks, designed and built by the same hands. Hard-scoped, and it ends in deployed software, not a handoff file.',
    image: 'https://barskydesign.pro/images/og/service-prototype-to-ship.png'
  },
  '/services': {
    kind: 'page',
    // Was 'UX/UI Design Services'. A real commercial query, but it describes
    // half the job — the half a buyer can get anywhere — and hides the part
    // that is actually the offer: the same person ships the code.
    title: 'Design & Build Services — SaaS, Web and Internal Tools',
    description: 'One person taking a product from research through interface design to a shipped React front end, database and deploy — not a chain of handoffs.',
    image: 'https://barskydesign.pro/images/og/page-services.png'
  },
  '/contact': {
    kind: 'page',
    title: 'Contact Barsky Design — Product Design & UX Consulting',
    description: 'Tell me what you’re working on and where it’s stuck — short messages are fine. Email, phone or the contact form. Remote worldwide, New Jersey, US Eastern.',
    image: 'https://barskydesign.pro/images/og/page-contact.png'
  },
  // Was 'UX Design Blog — Product Design Insights'. Both halves address the
  // profession, and "insights" is the filler word that survives every edit
  // because it means nothing. The page itself now leads with a buyer-facing
  // track ("If you're building something") ahead of the craft writing, so the
  // title should say what the first thing on the page is.
  '/blog': {
    kind: 'page',
    title: 'Notes on Building and Shipping Products | Barsky Design',
    description: 'What goes wrong once a product meets real data, real approval chains and people who already have a way of doing this. 15+ years, fintech to pharma.',
    image: 'https://barskydesign.pro/images/og/page-blog.png'
  },
  '/about': {
    kind: 'page',
    title: 'About Hiram Barsky — 15+ Years Product Design',
    description: 'Independent product designer and developer. I design and build SaaS, web apps, mobile apps and internal tools end to end. 15+ years in fintech and healthcare.',
    image: 'https://barskydesign.pro/images/og/page-about.png'
  },
  '/store': {
    kind: 'page',
    title: 'Design Resources & Templates — Barsky Design',
    description: 'Templates for the two things designers keep rewriting from scratch: case-study structures and the posts that point at them. $10 each, sold by request.',
    image: 'https://barskydesign.pro/images/og/page-store.png'
  },
  '/services/ux-ui-design': {
    kind: 'service',
    entityName: 'Product Design Services',
    title: 'Product Design Services — Research to Code | Barsky Design',
    description: 'Research, interface design and a working front end — from one person who sees the decision through to production. 15+ years in fintech and healthcare.',
    image: 'https://barskydesign.pro/images/og/service-ux-ui-design.png'
  },
  '/services/mobile-app-design': {
    kind: 'service',
    entityName: 'Mobile App Design Services',
    title: 'Mobile App Design — iOS & Android UX/UI | Barsky Design',
    description: 'Design and build for phone-first products: the interface, the interaction model and the front end. Designed at phone width first, tested on a real device.',
    image: 'https://barskydesign.pro/images/og/service-mobile-app-design.png'
  },
  '/services/web-development': {
    kind: 'service',
    entityName: 'Web Development Services',
    title: 'Web Development — React & Frontend | Barsky Design',
    description: 'React and TypeScript front ends and the thin backend behind them: database, deploy pipeline, and the prerendering most React sites get wrong. New or inherited.',
    image: 'https://barskydesign.pro/images/og/service-web-development.png'
  }
};

// Project-specific SEO mappings
export const PROJECT_SEO_MAP: Record<string, { title: string; description: string; image: string; published?: string; modified?: string; }> = {
  "crypto": {
    title: "Crypto Trading Platform | Fintech UX Case Study — Barsky Design",
    description: "How I eliminated the fear that makes 60% of beginners quit before their first trade through trust-building UX design.",
    image: "https://barskydesign.pro/images/og/crypto.png"
  },
  "herbalink": {
    title: "HerbaLink Healthcare Marketplace | UX Case Study — Barsky Design",
    description: "Herbalist marketplace built around credential verification, safety information and guided matching, so people can tell who is qualified before they book.",
    image: "https://barskydesign.pro/images/og/herbalink.png",
    modified: "2026-09-21"
  },
  "splittime": {
    title: "SplitTime Co-Parenting App | Mobile UX Case Study — Barsky Design",
    description: "Designing a co-parenting platform that reduces family conflict through intuitive scheduling, transparent expense tracking, and secure messaging between divorced parents.",
    image: "https://barskydesign.pro/images/og/splittime.png"
  },
  "business-management": {
    title: "Enterprise Operations Platform | B2B UX Case Study — Barsky Design",
    description: "Modular business management platform that cut manual work by centralizing inventory, workflows, and analytics with actionable insights across teams.",
    image: "https://barskydesign.pro/images/og/business-management.png",
    modified: "2026-09-21"
  },
  "investor-loan-app": {
    title: "Fintech Loan Platform | Investment App UX Case Study — Barsky Design",
    description: "Streamlined fintech underwriting that cut loan processing time 40% while improving compliance, decision clarity, and borrower experience through better UX.",
    image: "https://barskydesign.pro/images/og/investor-loan-app.png"
  },
  catchbuddy: {
    title: "CatchBuddy: Trust in a Pickup Sports App | Case Study",
    description:
      "The easy part is getting two strangers to meet in a park; the hard part is getting them to feel safe. How that shaped every screen of a pickup-sports app.",
    image: "https://barskydesign.pro/images/og/catchbuddy.png"
  },
  "dae-search": {
    title: "Enterprise Data Discovery | Search UX Case Study — Barsky Design",
    description: "Advanced search platform with faceted filters and relevance tuning that helps data analysts find trustworthy assets 3x faster across enterprise sources.",
    image: "https://barskydesign.pro/images/og/dae-search.png"
  },
  "email-creation-ai": {
    title: "AI Email Workflow for Pharma | MLR Review UX Case Study",
    description:
      "A six-step AI-assisted workflow for pharma HCP email, designed around Medical Writer, Content Ops, Brand and MLR approval gates rather than the writing itself.",
    image: "https://barskydesign.pro/images/og/email-creation-ai.png"
  },
};

// Blog post image mappings with enhanced SEO-optimized data
export const BLOG_IMAGE_MAP: Record<string, string> = {
  // The seven posts built through the wrap() helper in blogData.ts were added
  // after this map and never got entries, so all seven fell through to
  // site.png -- one identical card for seven different posts in any feed
  // they were shared into. Their generated 1200x630 cards already existed
  // in public/images/og/; only the wiring was missing. (2026-11-28)
  "learning-ai-design-with-claude": "https://barskydesign.pro/images/og/blog-learning-ai-design-with-claude.png",
  "prompt-engineering-for-designers": "https://barskydesign.pro/images/og/blog-prompt-engineering-for-designers.png",
  "designing-ai-native-interfaces": "https://barskydesign.pro/images/og/blog-designing-ai-native-interfaces.png",
  "chatgpt-vs-claude-vs-gemini-for-ux": "https://barskydesign.pro/images/og/blog-chatgpt-vs-claude-vs-gemini-for-ux.png",
  "ai-powered-prototype-weekend": "https://barskydesign.pro/images/og/blog-ai-powered-prototype-weekend.png",
  "designing-trust-into-ai": "https://barskydesign.pro/images/og/blog-designing-trust-into-ai.png",
  "figma-to-production-with-ai": "https://barskydesign.pro/images/og/blog-figma-to-production-with-ai.png",
// Every entry here used to point at /images/blog-*.jpg. None of those files
// exist, so ten posts shipped an og:image that 404s. These are the generated
// 1200x630 cards from scripts/generate-og-images.py, which is also what the
// hardcoded og:image:width/height in inject-seo-html.ts actually describes.
  "one-person-or-a-team": "https://barskydesign.pro/images/og/blog-one-person-or-a-team.png",
  "finding-first-ux-job-guide": "https://barskydesign.pro/images/og/blog-finding-first-ux-job-guide.png",
  "design-systems-that-get-used": "https://barskydesign.pro/images/og/blog-design-systems-that-get-used.png",
  "ai-enhanced-ux-designer-future": "https://barskydesign.pro/images/og/blog-ai-enhanced-ux-designer-future.png",
  "user-research-shoestring-budget": "https://barskydesign.pro/images/og/blog-user-research-shoestring-budget.png",
  "built-product-without-real-data": "https://barskydesign.pro/images/og/blog-built-product-without-real-data.png",
  "building-products-nobody-asked-for": "https://barskydesign.pro/images/og/blog-building-products-nobody-asked-for.png",
  "wireframes-to-wow-visual-hierarchy": "https://barskydesign.pro/images/og/blog-wireframes-to-wow-visual-hierarchy.png",
  "case-study-writing": "https://barskydesign.pro/images/og/blog-case-study-writing.png",
  "beautiful-interface-doesnt-convert": "https://barskydesign.pro/images/og/blog-beautiful-interface-doesnt-convert.png",
  "research-without-users": "https://barskydesign.pro/images/og/blog-research-without-users.png",

  // Added 2026-11-12. These posts already had a correct 1200x630 card sitting
  // unused in public/images/og/ — nothing pointed at it, so og:image fell back
  // to the raw cover art. Those covers are 3:2 or 16:9 (one is 1400x1008), and
  // social platforms crop to roughly 1.91:1, so a LinkedIn share centre-cropped
  // the artwork into whatever happened to be in the middle. No new art needed;
  // this is only the mapping that was missing.
  "demo-works-shipping-is-different": "https://barskydesign.pro/images/og/blog-demo-works-shipping-is-different.png",
  "designer-who-codes-argument-is-over": "https://barskydesign.pro/images/og/blog-designer-who-codes-argument-is-over.png",
  "designing-for-trust-when-the-product-is-the-risk": "https://barskydesign.pro/images/og/blog-designing-for-trust-when-the-product-is-the-risk.png",
  "everyones-portfolio-looks-good-now": "https://barskydesign.pro/images/og/blog-everyones-portfolio-looks-good-now.png",
  "how-to-interview-a-designer-now": "https://barskydesign.pro/images/og/blog-how-to-interview-a-designer-now.png",
  "i-just-wanted-to-send-someone-a-video": "https://barskydesign.pro/images/og/blog-i-just-wanted-to-send-someone-a-video.png",
  "scope-discipline-when-building-is-cheap": "https://barskydesign.pro/images/og/blog-scope-discipline-when-building-is-cheap.png",
  "shipping-got-cheap-hiring-got-harder": "https://barskydesign.pro/images/og/blog-shipping-got-cheap-hiring-got-harder.png",
  "taste-is-the-whole-job": "https://barskydesign.pro/images/og/blog-taste-is-the-whole-job.png",
  "two-bugs-ai-wrote-that-i-had-to-find": "https://barskydesign.pro/images/og/blog-two-bugs-ai-wrote-that-i-had-to-find.png",
  "what-ai-changed-and-what-it-didnt": "https://barskydesign.pro/images/og/blog-what-ai-changed-and-what-it-didnt.png",
  "what-one-person-can-ship-now": "https://barskydesign.pro/images/og/blog-what-one-person-can-ship-now.png",
  "why-enterprise-tools-lose-to-excel": "https://barskydesign.pro/images/og/blog-why-enterprise-tools-lose-to-excel.png",

  // These eight had no card at all, so og:image fell back to a 3:2 hero.
  // Generated 2026-11-12 by scripts/generate-og-images.py.
  "ai-ate-the-junior-job": "https://barskydesign.pro/images/og/blog-ai-ate-the-junior-job.png",
  "designers-shipping-ai-code": "https://barskydesign.pro/images/og/blog-designers-shipping-ai-code.png",
  "designing-ai-first-products-that-ship": "https://barskydesign.pro/images/og/blog-designing-ai-first-products-that-ship.png",
  "portfolio-proof-not-pictures": "https://barskydesign.pro/images/og/blog-portfolio-proof-not-pictures.png",
  "solo-building-with-ai": "https://barskydesign.pro/images/og/blog-solo-building-with-ai.png",
  "the-business-case-for-design": "https://barskydesign.pro/images/og/blog-the-business-case-for-design.png",
  "trust-is-a-design-material": "https://barskydesign.pro/images/og/blog-trust-is-a-design-material.png",
  "what-is-an-ai-first-product-designer": "https://barskydesign.pro/images/og/blog-what-is-an-ai-first-product-designer.png",

  // Added 2026-11-30 (evening). The 2026-11-28 pass closed "shared OG cards"
  // — twelve routes serving one identical card — and that measurement could
  // not see these ten, because each already served a *different* image. It
  // was the wrong shape. Every one fell back to a raw cover photo while
  // inject-seo-html.ts hardcodes og:image:width=1200 / height=630, so the
  // declared dimensions described a card that was not being served:
  // 1500x1125 (4:3), 2880x1800 (8:5), 802x656 (1.22:1), 1763x1121, and so on
  // against the 1.91:1 these platforms crop to. One of them pointed at
  // /images/investor-loan-app/hero.webp — the pulled case study.
  // All ten correct 1200x630 cards already existed in public/images/og/.
  // No art was generated; this is the wiring, same as 2026-11-12 and -11-28.
  "beginner-or-pro-is-a-false-choice": "https://barskydesign.pro/images/og/blog-beginner-or-pro-is-a-false-choice.png",
  "a-to-do-app-doesnt-prove-anything": "https://barskydesign.pro/images/og/blog-a-to-do-app-doesnt-prove-anything.png",
  "you-dont-replace-excel-by-being-better": "https://barskydesign.pro/images/og/blog-you-dont-replace-excel-by-being-better.png",
  "the-work-is-deleting-not-generating": "https://barskydesign.pro/images/og/blog-the-work-is-deleting-not-generating.png",
  "when-trust-is-the-product": "https://barskydesign.pro/images/og/blog-when-trust-is-the-product.png",
  "design-for-the-approval-gates": "https://barskydesign.pro/images/og/blog-design-for-the-approval-gates.png",
  "verification-is-a-door-not-a-sticker": "https://barskydesign.pro/images/og/blog-verification-is-a-door-not-a-sticker.png",
  "a-filter-nobody-opens": "https://barskydesign.pro/images/og/blog-a-filter-nobody-opens.png",
  "if-you-make-people-do-math": "https://barskydesign.pro/images/og/blog-if-you-make-people-do-math.png",
  "finding-the-data-is-half-the-job": "https://barskydesign.pro/images/og/blog-finding-the-data-is-half-the-job.png",
  "a-passing-check-is-a-claim": "https://barskydesign.pro/images/og/blog-a-passing-check-is-a-claim.png",
};

// Enhanced blog post SEO data
/* title and description are optional because getBlogSEO omits each key when it
   has no value (see the comment there). A slug can therefore carry dates alone
   and keep the title UnifiedSEO derives from blogData.

   Two keys here are for posts that no longer exist, and both are inert --
   getBlogSEO is only ever called with a slug read out of blogData, so neither
   is reachable. Checked 2026-12-05 rather than deleted, so the next run does
   not re-investigate them:
     portfolio-red-flags-no-interviews -- retired; public/_redirects:5 301s it
       to /blog/everyones-portfolio-looks-good-now. The entry preserves the old
       title the redirect inherits nothing from.
     ai-in-design -- removed long ago with no redirect; /blog/ai-in-design 404s.
       Its title still says "2025". Dead data, not a stale live claim. */
export const BLOG_SEO_MAP: Record<string, { title?: string; description?: string; published?: string; modified?: string; }> = {
  // Carried over from barsky.design. Each post shipped its own short SERP
  // title/description there because the excerpts run long (one is 294
  // characters); without these the excerpt gets cut mid-sentence.
  "ai-ate-the-junior-job": {
    title: "AI ate the entry-level job",
    description: "AI didn\u2019t kill junior designers and developers. It killed the boring tasks that used to teach them the job \u2014 and that gap shows up years later.",
    published: "2026-08-07",
    modified: "2026-11-28"
  },
  "what-is-an-ai-first-product-designer": {
    title: "What is an AI-first product designer?",
    description: "An AI-first product designer owns the whole experience of a product whose core value comes from AI \u2014 including how the model behaves when it\u2019s wrong.",
    published: "2026-07-18",
    modified: "2026-12-04"
  },
  "portfolio-proof-not-pictures": {
    title: "Build a portfolio for robots and humans",
    description: "By 2026 most portfolios are parsed by an AI screener before a person opens them, and the human bar moved from pretty mockups to proof you can ship.",
    published: "2026-07-11",
    modified: "2026-11-28"
  },
  "designers-shipping-ai-code": {
    title: "Half of designers now ship AI code. Good.",
    description: "The State of AI in Design 2026 report says the designer-who-ships is now the norm. What separates shipped from slop is the taste layer.",
    published: "2026-07-08",
    modified: "2026-11-28"
  },
  "designing-ai-first-products-that-ship": {
    title: "Designing AI-first products that ship",
    description: "Most AI features stall in the demo phase. Here\u2019s the design discipline that gets them into people\u2019s hands.",
    published: "2026-06-18",
    modified: "2026-11-28"
  },
  "trust-is-a-design-material": {
    title: "Trust is a design material",
    description: "Products don\u2019t fail because they\u2019re wrong. They fail because nobody can defend acting on them. Trust is a material you design with, not a feeling.",
    published: "2026-05-02",
    modified: "2026-11-28"
  },
  "solo-building-with-ai": {
    title: "Ship something small: the fastest way to grow",
    description: "The fastest way to grow as a designer or developer right now is to ship one small thing end to end \u2014 and AI just removed every excuse.",
    published: "2026-03-11",
    modified: "2026-11-28"
  },
  "the-business-case-for-design": {
    title: "Making the business case for design",
    description: "Leaders approve what they can measure. How to put a defensible number on design work.",
    published: "2026-01-27",
    modified: "2026-11-28"
  },

  // SERP title only — the post keeps its full headline on the page. With the
  // brand suffix dropped it still ran 64 chars; this is the same title minus
  // the trailing "and Uncertainty".
  "designing-trust-into-ai": {
    title: "Designing Trust into AI: Handling Hallucinations",
    description:
      "What to show a user when the model is not sure, and how to design the moment an AI gets something wrong.",
    modified: "2026-12-04"
  },
  "a-filter-nobody-opens": {
    title: "A Filter Nobody Opens Isn't a Feature",
    description: "Some content is global, some regional. Put that in a filter menu and the person who most needs it never sees it, because they arrived from a link.",
    published: "2026-08-27",
    modified: "2026-11-27"
  },
  "the-work-is-deleting-not-generating": {
    title: "The Work Is Deleting, Not Generating",
    description: "AI made producing screens almost free. That moved the bottleneck from making things to deciding which ones to throw away \u2014 and no model will do that part\u2026",
    published: "2026-08-25",
    modified: "2026-11-25"
  },
  "when-trust-is-the-product": {
    title: "When Trust Is the Product, It Can't Be a Feature",
    description: "Getting two strangers to agree to meet at a park is easy. Getting them to feel fine about it is the entire product \u2014 and it's not something you bolt on\u2026",
    published: "2026-08-25",
    modified: "2026-09-13"
  },
  "if-you-make-people-do-math": {
    title: "If You Make People Do Maths, They Guess or They Leave",
    description: "A price of 67\u00a2 tells you the odds are 67%. Almost nobody works that out in their head, and the ones who try get it wrong. Do the arithmetic for them.",
    published: "2026-08-25",
    modified: "2026-11-25"
  },
  "finding-the-data-is-half-the-job": {
    title: "Finding the Data Is Half the Job",
    description: "An analyst searches for revenue and gets forty results. The search worked. The next twenty minutes \u2014 deciding which table to trust \u2014 is the part nobody\u2026",
    published: "2026-08-25",
    modified: "2026-10-02"
  },
  "verification-is-a-door-not-a-sticker": {
    title: "Verification Is a Door, Not a Sticker",
    description: "Most directories let anyone list, then put a badge on whoever checked out. Flipping that \u2014 nobody is visible until they're verified \u2014 gives you a smaller\u2026",
    published: "2026-08-25",
    modified: "2026-09-13"
  },
  "you-dont-replace-excel-by-being-better": {
    title: "You Don't Replace Excel by Being Better Than Excel",
    description: "A bank was running multi-million-dollar loan deals in spreadsheets. The software that replaces that has to lose to Excel on flexibility and win on the\u2026",
    published: "2026-08-25",
    modified: "2026-11-27"
  },
  "beginner-or-pro-is-a-false-choice": {
    title: "Beginner or Pro Is a False Choice, and Both Sides Pay for It",
    description: "Easy apps hide complexity and charge for it. Pro apps expose everything and assume confidence you may not have. The split is a business decision dressed\u2026",
    published: "2026-08-25",
    modified: "2026-11-27"
  },
  "a-to-do-app-doesnt-prove-anything": {
    title: "A To-Do App Doesn't Prove Anything",
    description: "Most “I built this with AI” portfolios pick something safe. Safe projects hide the only question worth answering: can you ship something that\u2026",
    published: "2026-08-25",
    modified: "2026-11-25"
  },
  "design-for-the-approval-gates": {
    title: "In Regulated Work, Design for the Gates \u2014 Not the AI",
    description: "A pharma email takes two weeks and touches five teams in five tools. The AI's job is the work between the humans, not the work the humans are legally\u2026",
    published: "2026-08-25",
    modified: "2026-11-27"
  },
  "i-just-wanted-to-send-someone-a-video": {
    title: "I Just Wanted to Send Someone a Video",
    description: "Recording your screen is free. Sending it is what everyone charges for — watermarks, five-minute caps, a sign-in wall for your viewer.",
    published: "2026-08-25",
    modified: "2026-09-13"
  },
  "demo-works-shipping-is-different": {
    title: "The Demo Works. Shipping Is a Different Job.",
    description: "A demo is the happy path with data you chose. The hard parts live where nobody demos: dates, permissions, empty screens, and jobs that run while you sleep.",
    published: "2026-08-10T09:00:00Z",
    modified: "2026-09-13"
  },
  "what-one-person-can-ship-now": {
    title: "What One Person Can Actually Ship Now",
    description: "Four products built solo, and the four walls solo actually hits: distribution, institutional trust, operations, and nobody there to check your work.",
    published: "2026-08-08T09:00:00Z",
    modified: "2026-09-13"
  },
  "two-bugs-ai-wrote-that-i-had-to-find": {
    title: "Two Bugs AI Wrote That I Had to Find Myself",
    description: "Two real bugs from a product built with AI: a model with no clock generating expired dates, and row-level security that returns silence, not errors.",
    published: "2026-08-05T09:00:00Z",
    modified: "2026-11-25"
  },
  "designing-for-trust-when-the-product-is-the-risk": {
    title: "Designing for Trust When the Product Is the Risk",
    description: "When being wrong costs someone their health, money, or safety, trust is the product. Credentials as a gate, safety built first, and what it costs.",
    published: "2026-08-01T09:00:00Z",
    modified: "2026-09-13"
  },
  "why-enterprise-tools-lose-to-excel": {
    title: "Why Enterprise Tools Lose to Excel",
    description: "Your competitor is not the other vendor. It is a spreadsheet that fits exactly, never says no, and has never lost anyone's data. How to beat it.",
    published: "2026-07-25T09:00:00Z",
    modified: "2026-09-13"
  },
  "taste-is-the-whole-job": {
    title: "When Generating Is Free, Taste Is the Whole Job",
    description: "AI can produce fifty screens in a minute. It won't tell you to delete four of them. What taste actually is, and how Ring Rival got twenty seconds faster.",
    published: "2026-07-22T09:00:00Z",
    modified: "2026-11-25"
  },
  "scope-discipline-when-building-is-cheap": {
    title: "Scope Discipline When Building Is Cheap",
    description: "Engineering cost used to do your prioritization for you. It stopped. Deciding what not to ship is now the only thing holding a product together.",
    published: "2026-07-18T09:00:00Z",
    modified: "2026-09-13"
  },
  "how-to-interview-a-designer-now": {
    title: "How to Interview a Designer Now",
    description: "Every portfolio is polished and every candidate has a demo. What to ask instead: what they deleted, where the number came from, what they overrode.",
    published: "2026-07-11T09:00:00Z",
    modified: "2026-09-13"
  },
  "designer-who-codes-argument-is-over": {
    title: "The Designer Who Codes Argument Is Over",
    description: "The gap between a design and a running product collapsed. What owning the build actually changes about the work, and what's genuinely worth learning.",
    published: "2026-07-09T09:00:00Z",
    modified: "2026-11-27"
  },
  "shipping-got-cheap-hiring-got-harder": {
    title: "Shipping Got Cheap. Hiring Got Harder.",
    description: "A working demo used to be evidence of skill. Now anyone can build one in a weekend. What design hiring should screen for instead, from 15+ years in.",
    published: "2026-06-26T09:00:00Z",
    modified: "2026-09-13"
  },
  "everyones-portfolio-looks-good-now": {
    title: "Everyone's Portfolio Looks Good Now",
    description: "Polish stopped being a signal the moment it became free. What still separates a designer: live products, written-down deletions, defensible numbers.",
    published: "2026-06-15T09:00:00Z",
    modified: "2026-11-27"
  },
  "one-person-or-a-team": {
    title: "One Person or a Team? When Each Is the Right Call — Barsky Design",
    description: "A designer then a developer, an agency, or one person who does both? What the handoff costs, where one person wins, and four times it is the wrong call.",
    published: "2026-11-17",
    modified: "2026-11-17"
  },
  "finding-first-ux-job-guide": {
    title: "The Take-Home Test Stopped Proving Anything | Design Hiring — Barsky Design",
    description: "Every candidate now submits work a model helped produce, so the artefact tells you little. What a design hiring process has to measure instead.",
    published: "2026-11-10",
    modified: "2026-12-04"
  },
  "design-systems-that-get-used": {
    title: "Design Systems Now Have Two Readers, One Is a Model — Barsky Design",
    description: "Component libraries used to be written for the developer who opened the docs. Now a model reads them at volume. What that changes about documentation.",
    published: "2026-11-03",
    modified: "2026-12-04"
  },
  "portfolio-red-flags-no-interviews": {
    title: "UX Portfolio Red Flags | Why You're Not Getting Interviews — Barsky Design",
    description: "Common UX portfolio mistakes that kill your chances. Learn what hiring managers look for and how to showcase your UX process effectively."
  },
  "ai-enhanced-ux-designer-future": {
    title: "What I Actually Use AI For, Hour by Hour — Barsky Design",
    description: "An inventory, not a prediction: where a model genuinely saves hours in design and front-end work, where it quietly costs more, and the line between the two.",
    published: "2026-10-20",
    modified: "2026-12-04"
  },
  "user-research-shoestring-budget": {
    title: "User Research With No Budget | And the Shortcut to Avoid — Barsky Design",
    description: "You can afford real research. What you cannot afford is the convincing substitute. How to run five useful conversations for nothing.",
    published: "2026-10-13",
    modified: "2026-12-04"
  },
  "built-product-without-real-data": {
    title: "Shipping an AI Feature Before You Have the Data | Cold Start — Barsky Design",
    description: "Every model-backed feature has a cold start. Designing the first week — when the system knows nothing about anyone — decides whether there is a second week.",
    published: "2026-09-29",
    modified: "2026-11-28"
  },
  "building-products-nobody-asked-for": {
    title: "Five Products Nobody Asked For | What Side Projects Teach — Barsky Design",
    description: "Five live products no client commissioned, and the honest accounting: what building them taught about shipping and finishing, and about demand (nothing).",
    published: "2026-09-22",
    modified: "2026-11-28"
  },
  "wireframes-to-wow-visual-hierarchy": {
    title: "Generated Layouts Have the Same Problem | Visual Hierarchy — Barsky Design",
    description: "Ask for a page and you get something clean, balanced and completely flat. Why hierarchy is the judgement that does not come in the box.",
    published: "2026-10-06",
    modified: "2026-12-04"
  },
  /* Dates only. The derived title and excerpt-description this post already
     serves are correct, so there is nothing to override -- but without
     `modified` here its dateModified and <lastmod> track the publish date
     forever, which is what check-content-dates was reporting as "(none)". */
  "a-passing-check-is-a-claim": {
    description: "Five times this year my own tooling reported done when it was not. What each one was hiding, and three questions that catch them without reading code.",
    published: "2026-12-03",
    modified: "2026-12-03"
  },

  "case-study-writing": {
    title: "A Case Study Is a Record of Decisions | How to Write One — Barsky Design",
    description: "Most portfolio case studies describe a process and never say what was at stake. The structure that forces out the decisions, the constraint and the trade.",
    published: "2026-10-27",
    modified: "2026-12-03"
  },
  "ai-in-design": {
    title: "Future of AI in Design | Designer's Perspective 2025 — Barsky Design",
    description: "How AI is transforming design work. Practical insights on tools, ethics, and career implications for UX and product designers."
  },
  "beautiful-interface-doesnt-convert": {
    title: "The Interface Is Rarely Why They Didn't Convert — Barsky Design",
    description: "When everything looks professional, a redesign stops being the lever. The reasons people leave have mostly moved to the copy, the pricing and the next step.",
    published: "2026-09-15",
    modified: "2026-11-28"
  },
  "research-without-users": {
    title: "Synthetic Users Will Agree With You | AI and Research — Barsky Design",
    description: "You can generate a persona and interview it. The one thing it will not do is tell you that you are wrong. Where synthetic research helps, and where it traps.",
    published: "2026-09-08",
    modified: "2026-11-28"
  },

  // These seven had no BLOG_SEO_MAP entry at all, so they fell through to the
  // generic fallback and could never declare a modified date — which is why
  // check-content-dates.mjs flagged them permanently. The title and description
  // below are exactly what each page was already serving; nothing was rewritten.
  // Added 2026-11-12 so the dates are declarable, not to change any copy.
  "learning-ai-design-with-claude": {
    title: "Learning AI Design with Claude: A Designer's Starter Kit",
    description: "How to get from zero to shipping AI-assisted design work using Claude as your daily thinking partner.",
    modified: "2026-12-04"
  },
  "prompt-engineering-for-designers": {
    title: "Prompt Engineering for Designers: From Brief to Pixel",
    description: "Prompts are the new design brief. Here is the structure that consistently turns a vague ask into usable output.",
    modified: "2026-12-04"
  },
  "designing-ai-native-interfaces": {
    title: "Designing AI-Native Interfaces: Patterns Beyond the Chatbox",
    /* 2026-12-04. The description here was the post's `excerpt` field
       byte-for-byte — true of 11 of these 49 overrides, which means the
       override was doing no work. Harmless on most of them; not on this one.
       This is the page Google has elected: 462 impressions, 46% of the whole
       site's search footprint, across twelve queries assigned unprompted —
       "ai interface design" (58), "ai interfaces" (36), "ai-native ui" (15),
       "ai native ui" (14), "beautiful ui for ai native interfaces" (11), "ai
       native interface" (9), "ai-native design" (9) and five more. It took 0
       clicks on every named query.

       "The chat bubble is the iframe of the AI era" is a good first line of a
       post and a poor search result: it names nothing the page contains and
       none of the language anyone typed. The replacement names four of the
       post's own <h2>s — "Inline over modal", "Generative surfaces",
       "Confidence as a first-class element", "Put the gate where the cost is"
       — so it describes the page instead of selling it. 149 characters against
       a median of 148 across these overrides.

       No count in it on purpose. "Seven patterns" would have been a number the
       page does not support: two of those headings are a counter-case ("When
       the chatbox is the right answer") and a tradeoff, not patterns.

       The other ten excerpt-as-description posts are deliberately left alone.
       This one has query data; they have none, and rewriting ten descriptions
       on one page's evidence is how a site-wide edit nobody asked for happens.

       Bounded honestly: a description cannot move a ranking, and nothing at
       average position 51.7 gets clicked whatever it says. The instrument is
       CTR on those twelve queries and it only means anything once position
       moves. If it has not moved in 30 days, this is untested, not failed. */
    description: "AI interface design past the chat panel: inline over modal, generative surfaces, confidence as a visible element, and where to put the approval gate.",
    modified: "2026-12-04"
  },
  "chatgpt-vs-claude-vs-gemini-for-ux": {
    title: "ChatGPT vs Claude vs Gemini for UX: Same Work, One Week",
    description: "Claude won synthesis and IA, ChatGPT fast ideation, Gemini reading screenshots. Same four UX tasks through all three, and how each one failed.",
    modified: "2026-12-04"
  },
  "ai-powered-prototype-weekend": {
    title: "Building Your First AI-Powered Prototype in a Weekend",
    description: "A two-day plan to go from idea to a working AI prototype your users can actually click through.",
    modified: "2026-12-04"
  },
  "figma-to-production-with-ai": {
    title: "From Figma to Production with AI: A Modern Designer's Stack",
    description: "The handoff is dead. Here is the AI-assisted stack I use to ship designs straight into a live React app.",
    modified: "2026-12-04"
  },
  "what-ai-changed-and-what-it-didnt": {
    title: "What AI Changed About Design Work, and What It Didn't",
    description: "Two years of building products solo with AI. The changes are real and specific, and so is the list of things that are exactly as hard as they always were.",
    modified: "2026-11-25"
  }
};

// Helper functions for getting SEO data

// Every key in STATIC_PAGE_SEO is slash-free, but Netlify serves both `/contact`
// and `/contact/` with a 200 and Google has indexed the variants (see the
// "Alternate page with proper canonical tag" note in docs/aeo-log.md). A lookup
// on the trailing-slash form missed and dropped the page onto the SITE_NAME
// fallback — wrong title, wrong description, right canonical. Observed on
// /contact on 2026-11-14.
export function getStaticPageSEO(path: string): Partial<SEOInput> | null {
  const key = path !== '/' && path.endsWith('/') ? path.slice(0, -1) : path;
  return STATIC_PAGE_SEO[key] || null;
}

export function getProjectSEO(projectId: string): Partial<SEOInput> | null {
  const project = PROJECT_SEO_MAP[projectId];
  if (!project) return null;
  
  return {
    kind: 'project',
    title: project.title,
    description: project.description,
    image: project.image,
    // Same omission as getBlogSEO below — see the note there.
    published: project.published,
    modified: project.modified
  };
}

export function getBlogSEO(slug: string): Partial<SEOInput> | null {
  const image = BLOG_IMAGE_MAP[slug];
  const seoData = BLOG_SEO_MAP[slug];
  if (!image && !seoData) return null;

  /* Every field here is omitted when it has no value, instead of being
     returned as undefined. The caller spreads this object LAST:

       seoInput = { title: `${post.title} — ${BRAND}`, ..., ...blogSeoOverride }

     and a spread of `{ title: undefined }` overwrites — `{a:1, ...{a:undefined}}`
     is `{a: undefined}`, not `{a:1}`. So a slug present in BLOG_IMAGE_MAP but
     absent from BLOG_SEO_MAP used to wipe out the title and description the
     caller had just built from blogData, and the page fell back to the site
     default: /blog/a-passing-check-is-a-claim served the right <title> and then
     hydration replaced it with "Hiram Barsky — Product Designer & Front-End
     Developer". Measured live 2026-12-03, two hours after that post shipped.
     Adding the og-card mapping is what triggered it: before, this function
     returned null for the slug and the spread never happened. */
  const out: Partial<SEOInput> = { kind: 'post' };
  if (image) out.image = image;
  if (seoData?.title) out.title = seoData.title;
  if (seoData?.description) out.description = seoData.description;
  /* The two dates were missing entirely until 2026-11-12, which made every
     hand-maintained date in BLOG_SEO_MAP dead weight: seoBuilder maps
     `published`/`modified` onto publishedTime/modifiedTime, structuredDataUtils
     reads modifiedTime for JSON-LD dateModified, and generate-sitemap reads
     `.modified` for <lastmod> — all three got undefined and silently fell back
     to the publish date. check-content-dates.mjs had been auditing a field that
     nothing consumed, which is why the dates drifted in the first place. */
  if (seoData?.published) out.published = seoData.published;
  if (seoData?.modified) out.modified = seoData.modified;
  return out;
}