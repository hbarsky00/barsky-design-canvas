import type { ConciergeIntent } from "../../../src/components/concierge/contract.ts";
import type { LinkId } from "./links.ts";

/**
 * The approved facts, and the written answer for each.
 *
 * Both modes use this file. Guided mode shows `answer` as written; AI mode
 * gives the model every `claim` and nothing else to work from. A question that
 * matches no record gets "I don't have a confirmed answer", never a guess.
 *
 * Rules for editing:
 *   - `claim` must be on a public page of this site. Name the page in `source`.
 *   - `status: "unknown"` marks something people ask that Hiram has not
 *     confirmed. The answer says so.
 *   - Never add rates, how projects are billed, how long they take, when Hiram
 *     is free, result percentages, certifications or client outcomes. The
 *     service pages print typical project lengths; those stay out of here until
 *     Hiram approves the assistant quoting them.
 *   - No retired or hidden projects. See links.ts.
 */
export interface KnowledgeRecord {
  id: string;
  intent: ConciergeIntent;
  claim: string;
  source: string;
  verified: string;
  status: "verified" | "unknown";
  /** Guided mode picks the first record, in file order, that matches. */
  match: RegExp;
  answer: string;
  actions: LinkId[];
}

const V = "2026-12-23";

export const KNOWLEDGE: KnowledgeRecord[] = [
  // ---- Reaching a person comes first: nobody has to qualify to be heard. ----
  {
    id: "contact",
    intent: "contact",
    claim:
      "Visitors can write to Hiram through the contact page, or book a free 30-minute call. No project details are needed first.",
    source: "/contact",
    verified: V,
    status: "verified",
    match:
      /\b(talk|speak|chat|meet|connect|reach|contact|email|message|call|hire|write)( \w+){0,2} (hiram|him|her|them|you|someone|a (real )?(human|person))\b|\bbook( \w+){0,3} (call|meeting|consultation|time)\b|\b(send|forward|pass)\b.*\b(hiram|him|them|inquiry|enquiry|brief|details)\b|\b(contact (details|info|information|page|form)|phone number|email address|free call|get in touch|let'?s talk|free consult(ation)?)\b|\b(schedule|set ?up|arrange)( (a|an|the|my|free|quick|short|intro|discovery)){1,3} (call|meeting|consult(ation)?|chat)\b(?! (app|tool|platform|system|schedul\w*|booking))|\b(i|we)(['’]d)?( \w+){0,4} (make|book|schedule|get|set up) an? appointment\b|^\W*(contact|consultation)\W*$/i,
    answer:
      "Of course. You can write Hiram a short brief here and check it before it goes, or book a free 30-minute call. You don't need to have the project worked out first.",
    actions: ["handoff", "book"],
  },
  {
    id: "browsing",
    intent: "other",
    claim: "Visitors are welcome to look around without contacting anyone.",
    source: "/",
    verified: V,
    status: "verified",
    match:
      /\b(just|only) (looking|browsing|exploring|curious)\b(?! for)|\blook(ing)? around\b|\bno,? thanks\b|\bnot ready\b/i,
    answer:
      "No problem. The case studies are a good place to start, and I'm here if a question comes up.",
    actions: ["case-studies", "close"],
  },

  // ---- What Hiram does not do, has not confirmed, or never quotes here. ----
  {
    id: "store",
    intent: "other",
    claim: "The store has two templates at $10 each, sold by request: case study templates and content templates.",
    source: "/store",
    verified: V,
    status: "verified",
    match:
      /\btemplates?\b|\byour (store|shop)\b/i,
    answer:
      "The store has two sets of templates at $10 each, sold by request: one for writing case studies and one for posts that point people to your work.",
    actions: ["store"],
  },
  {
    id: "branding",
    intent: "services",
    claim: "Hiram does not do brand identity work. Hiram does design the look and feel of websites and apps.",
    source: "/services/web-development",
    verified: V,
    status: "verified",
    match:
      /\b(branding|logos?|visual identity|brand identity|rebrand\w*|brand guidelines|graphic design)\b/i,
    answer: "No, brand identity isn't something Hiram takes on. Designing how a website or app looks and works is. Which one do you mean: a logo and identity, or the look and feel of a product?",
    actions: ["ux-ui-design", "handoff"],
  },
  {
    id: "marketing",
    intent: "services",
    claim: "Hiram does not run marketing campaigns. SEO, copywriting, and work on site builders such as WordPress or Shopify are not confirmed as services.",
    source: "/services/web-development (campaigns); the rest: none",
    verified: V,
    status: "unknown",
    match:
      /\b(seo|search engine optimi[sz]ation|google ads|advertis\w+|social media (marketing|management|posts?)|copywriting|content writing|wordpress|shopify|webflow|squarespace|wix)\b|\bmarketing\b(?! (web)?(site|page))/i,
    answer: "Hiram doesn't run marketing campaigns, and I don't have confirmation that SEO, copywriting or site-builder work is offered. The published services are design and development of SaaS, web apps, mobile apps and internal tools. If it's one part of a larger project, it's worth asking.",
    actions: ["services", "handoff"],
  },
  {
    id: "availability",
    intent: "timeline",
    claim: "Hiram's current availability is not confirmed here. Only Hiram can confirm it.",
    source: "none",
    verified: V,
    status: "unknown",
    match:
      /\b(are|is) (you|hiram) (currently |still )?(available|free|busy|booked)\b|\bavailability\b|\b(taking on|accepting) (new |more )?(work|clients|projects)\b|\b(when|how soon|can|could) (can |could )?(you|hiram|we) (\w+ )?start\b|\bstart (now|today|tomorrow|immediately|right away|next)\b/i,
    answer:
      "I can't see Hiram's schedule, so I can't say when a project could start. Hiram can tell you directly. If you have a date in mind, include it in your message.",
    actions: ["handoff", "book"],
  },
  {
    id: "pricing",
    intent: "pricing",
    claim:
      "Hiram does not publish prices. They need to understand the scope before quoting. The first call is free.",
    source: "/#faq",
    verified: V,
    status: "verified",
    match:
      /\b(how much|price|prices|pricing|cost|costs|rate|rates|hourly|fee|fees|charge|charges|quote|quotes|estimate|estimates|budget|expensive|afford|cheap|retainer|deposit|invoice)\b/i,
    answer:
      "It depends on what needs building, and Hiram doesn't publish prices, so I don't have a number to give you. The first call is free, and it's the quickest way to a real answer. Is this something new, or a redesign of something you already have?",
    actions: ["handoff", "book"],
  },
  {
    id: "timeline",
    intent: "timeline",
    claim:
      "How long a project takes depends on scope, features, integrations and feedback. No timeline can be promised before Hiram has seen the scope. Hiram would rather cut scope than extend a timeline.",
    source: "/#faq",
    verified: V,
    status: "verified",
    match:
      /\b(how (long|soon|fast|quickly)|timeline|timelines|timeframe|time frame|deadline|turnaround|rush|urgent|asap|launch date|delivery date|(by|in|within) (\w+ ){0,2}(days?|weeks?|months?))\b/i,
    answer:
      "It depends on the features, the integrations and how settled the scope is, so I can't promise a date. Hiram's stated approach is to cut scope before letting a timeline slip. Do you have a launch date in mind?",
    actions: ["handoff", "prototype-to-ship"],
  },
  {
    id: "guarantees",
    intent: "process",
    claim:
      "Hiram agrees with a client up front on what would count as success, and does not quote average improvement figures.",
    source: "/#faq",
    verified: V,
    status: "verified",
    match:
      /\b(guarantee\w*|roi|success rate|conversion rates?|success metrics|kpis?|testimonials?|(client|customer) reviews|references)\b|\b(what|your|the|any|prove\w*) (kind of )?results\b/i,
    answer:
      "Hiram doesn't quote average improvement figures. You agree up front on what would count as success, and it has to be something you can observe, like a task people finish instead of abandoning.",
    actions: ["case-studies", "handoff"],
  },
  {
    id: "nda",
    intent: "other",
    claim: "Whether Hiram signs an NDA is not confirmed here.",
    source: "none",
    verified: V,
    status: "unknown",
    match:
      /\b(nda|non-?disclosure|confidential\w*|contract|contracts|intellectual property|own the code|who owns)\b/i,
    answer:
      "I don't have confirmed contract terms, so that's one for Hiram. You can ask without describing the project itself, and please keep confidential details out of this chat.",
    actions: ["handoff", "book"],
  },

  // ---- Who is asking. ----
  {
    id: "careers",
    intent: "partnership",
    claim: "Barsky Design is one person. There are no open roles published on this site.",
    source: "/about",
    verified: V,
    status: "verified",
    match:
      /\b(are you hiring|job (openings?|opportunit\w+|offer)|open (roles?|positions?)|vacanc\w+|internships?|work for you|join your team|recruiter|full-?time (role|position|job)|my (resume|cv))\b/i,
    answer:
      "Barsky Design is one person, and there are no open roles listed here. If you have a role or an introduction for Hiram, the contact page is the place to send it.",
    actions: ["contact", "about"],
  },
  {
    id: "agencies",
    intent: "partnership",
    claim: "Agencies and development shops bring Hiram in for overflow work, under the agency's brand.",
    source: "/services/prototype-to-ship",
    verified: V,
    status: "verified",
    match:
      /\b(agency|agencies|white-?label|subcontract\w*|overflow|partner with|partnerships?|collaborat\w+ with (you|hiram)|dev shop)\b/i,
    answer:
      "Yes. Agencies and development shops bring Hiram in for overflow work, under their own brand. Hiram can take a feature end to end and hand back working code for your team to review.",
    actions: ["prototype-to-ship", "handoff"],
  },
  {
    id: "product-support",
    intent: "other",
    claim: "This assistant cannot help with accounts on the live products.",
    source: "none",
    verified: V,
    status: "verified",
    match:
      /\b(my account|can'?t (log|sign) ?in|reset my|refund|unsubscribe|bug report|cancel my)\b/i,
    answer:
      "I can't see accounts or orders, so I can't fix that here. Tell Hiram which product it is and what happened through the contact page.",
    actions: ["contact"],
  },

  // ---- How the work is done. ----
  {
    id: "process",
    intent: "process",
    claim:
      "Hiram shows a working, clickable screen early instead of a static design, names the risky parts of a plan before starting, and prefers cutting scope to extending a timeline.",
    source: "/#faq",
    verified: V,
    status: "verified",
    match:
      /\b((your|the|hiram'?s|design|working) process|process (work|like)|how (do|does|would|will) (you|hiram|this|we) (work|start|begin|approach|run)|your approach|methodology|what happens (next|first|after)|get(ting)? started|next steps?)\b/i,
    answer:
      "It starts with a conversation, which sets the shape of the work. After that you see a working screen you can click early on, instead of a static picture. Hiram also tells you which parts of the plan look risky before starting.",
    actions: ["prototype-to-ship", "book"],
  },
  {
    id: "accessibility",
    intent: "process",
    claim: "Hiram builds to WCAG 2.1 AA. It is a practice Hiram works to, not a certification.",
    source: "/#faq",
    verified: V,
    status: "verified",
    match: /\b(accessib\w*|wcag|a11y|ada|screen readers?|section 508)\b/i,
    answer:
      "Hiram builds to WCAG 2.1 AA. That's a way of working, not a certification. It covers keyboard paths, focus states, measured contrast and testing with a screen reader.",
    actions: ["design-systems", "about"],
  },

  // ---- Work in one industry, before the general question about work. ----
  {
    id: "work-health",
    intent: "work",
    claim:
      "HerbaLink is a live booking marketplace for certified herbalists. ManuscriptRx is a self-initiated concept, with no client, for AI-assisted pharma email. Hiram has 15+ years across fintech, healthcare and pharma.",
    source: "/project/herbalink, /project/email-creation-ai, /about",
    verified: V,
    status: "verified",
    match: /\b(health\w*|medical|medicine|pharma\w*|clinic\w*|patient\w*|wellness|biotech|hospital\w*)\b/i,
    answer:
      "Healthcare and pharma are part of Hiram's 15+ years of experience. HerbaLink is a live booking marketplace for certified herbalists. ManuscriptRx is a self-initiated concept for AI-assisted pharma email, so read it for the thinking, not as client work.",
    actions: ["case-herbalink", "case-manuscriptrx"],
  },
  {
    id: "work-finance",
    intent: "work",
    claim:
      "Hiram's work history includes PNC, Bank of America, KPMG and, currently, Verisk. Stips is a live play-money prediction market.",
    source: "/about",
    verified: V,
    status: "verified",
    match:
      /\b(fintech|financ\w*|bank\w*|insur\w*|trading|invest\w*|loan\w*|crypto)\b/i,
    answer:
      "Finance runs through Hiram's work history: PNC, Bank of America and KPMG, plus insurance software at Verisk. For something you can open now, Stips is a live prediction market that uses play money.",
    actions: ["about", "live-stips"],
  },
  {
    id: "work-marketplace",
    intent: "work",
    claim: "HerbaLink is a booking marketplace and CatchBuddy matches people for pickup sports. Both are live.",
    source: "/project/herbalink, /project/catchbuddy",
    verified: V,
    status: "verified",
    match: /\b(marketplace\w*|booking|bookings|appointment\w*|directory|two-?sided|community|social app|sports?|fitness)\b/i,
    answer:
      "Two live products are close to that. HerbaLink is a booking marketplace for certified herbalists. CatchBuddy brings strangers together for pickup sports, so most of its design is about trust and safety.",
    actions: ["case-herbalink", "case-catchbuddy"],
  },
  {
    id: "work-games",
    intent: "work",
    claim: "Ring Rival and Fire Lion are live browser games Hiram designed and built.",
    source: "/",
    verified: V,
    status: "verified",
    match: /\b(game|games|gaming|arcade)\b/i,
    answer:
      "Hiram has built two browser games you can play now: Ring Rival, a boxing game, and Fire Lion, an arcade word game.",
    actions: ["live-ringrival", "live-firelion"],
  },

  // ---- Services, most specific first. ----
  {
    id: "service-internal-tools",
    intent: "services",
    claim:
      "Hiram designs and develops internal tools. DAE Search is an enterprise data search platform Hiram redesigned.",
    source: "/, /project/dae-search",
    verified: V,
    status: "verified",
    match:
      /\b(internal (tool|tools|app|dashboard|system|platform|software)|dashboard|dashboards|admin panel|back ?office|spreadsheet\w*|excel|enterprise|data (search|platform|tool)|crm|erp|workflow tool|operations)\b/i,
    answer:
      "Yes, internal tools are one of the four things Hiram designs and develops. DAE Search is the closest case study: an enterprise data search, redesigned so people could trust what it returned. What does your team use today?",
    actions: ["case-dae-search", "handoff"],
  },
  {
    id: "service-ai",
    intent: "services",
    claim:
      "Hiram designs AI products, including how they behave when the model is uncertain or wrong. Hiram designs behavior around a model and does not train models.",
    source: "/services/ai-product-design",
    verified: V,
    status: "verified",
    match:
      /\b(ai|artificial intelligence|machine learning|llms?|gpt|generative|copilot|train\w* (a )?models?)\b/i,
    answer:
      "Yes. Hiram designs products built around AI, including what they do when the model is unsure or wrong. Hiram doesn't train models. If a simpler feature would do the job, expect to hear that too.",
    actions: ["ai-product-design", "case-manuscriptrx"],
  },
  {
    id: "service-mobile",
    intent: "services",
    claim: "Hiram designs and develops mobile apps for iOS and Android. CatchBuddy is a live mobile product.",
    source: "/services/mobile-app-design",
    verified: V,
    status: "verified",
    match: /\b(mobile|ios|iphone|android|app store|phone app|pwa)\b/i,
    answer:
      "Yes, Hiram designs and develops mobile apps. CatchBuddy is a live example, built for people arranging a game on their phone. What should your app help someone do?",
    actions: ["case-catchbuddy", "mobile-app-design"],
  },
  {
    id: "service-redesign",
    intent: "services",
    claim:
      "Hiram works on existing products that have drifted, as well as new ones. UX/UI design is a published service.",
    source: "/#faq, /services/ux-ui-design",
    verified: V,
    status: "verified",
    match: /\b(redesign\w*|re-design|revamp|refresh|moderni[sz]e\w*|existing (product|app|site|website|platform)|outdated|improve (my|our)|audit|ux review)\b/i,
    answer:
      "Yes. Much of Hiram's work with established companies is on an existing product that people have started to work around. What's the part that isn't working for your users?",
    actions: ["ux-ui-design", "handoff"],
  },
  {
    id: "service-design-systems",
    intent: "services",
    claim:
      "Hiram builds design systems in React and TypeScript, with tokens, accessible components and written rules for changing them.",
    source: "/services/design-systems",
    verified: V,
    status: "verified",
    match: /\b(design systems?|component library|components|tokens|style ?guide|storybook)\b/i,
    answer:
      "Yes. Hiram builds design systems in code: tokens, accessible React components, and written rules for who can change them. If one person builds all your UI, the advice on the service page is to define tokens now and wait on the rest.",
    actions: ["design-systems"],
  },
  {
    id: "service-research",
    intent: "services",
    claim:
      "UX strategy and research turns an unclear problem into a plan: findings, mapped flows, a prioritised roadmap and the business case.",
    source: "/services/ux-strategy-research",
    verified: V,
    status: "verified",
    match: /\b(research|strategy|user testing|usability|interviews?|roadmap|validate|discovery|figure out what)\b/i,
    answer:
      "Yes. Strategy and research turns an unclear problem into a plan: what to build, for whom and in what order. It can start from evidence you already have, like analytics and support tickets.",
    actions: ["ux-strategy-research", "handoff"],
  },
  {
    id: "service-saas",
    intent: "services",
    claim: "Hiram designs and develops SaaS products, through to a deployed first version.",
    source: "/services/prototype-to-ship",
    verified: V,
    status: "verified",
    match: /\b(saas|mvp|startup|start-up|founder|prototype|first version|v1|product idea|idea for|have an idea|subscription product)\b/i,
    answer:
      "Yes. Hiram designs and develops SaaS products through to a live first version, so you don't need to assemble a team to get there. What problem should yours solve?",
    actions: ["prototype-to-ship", "case-herbalink"],
  },
  {
    id: "service-web",
    intent: "services",
    claim: "Hiram designs and develops web apps in React and TypeScript.",
    source: "/services/web-development",
    verified: V,
    status: "verified",
    match: /\b(web ?apps?|web ?sites?|web development|landing page|portal|platform|front-?end|online store|e-?commerce)\b/i,
    answer:
      "Hiram designs and develops web apps in React and TypeScript, and the same person does both. Is yours mostly pages to read, or something people log in to and use?",
    actions: ["web-development", "handoff"],
  },
  {
    id: "service-app",
    intent: "services",
    claim: "Hiram designs and develops apps, for web and mobile.",
    source: "/",
    verified: V,
    status: "verified",
    match: /\b(build|make|create|develop|design|code|need|want)\b.*\b(app|apps|application|product|tool|software|system)\b/i,
    answer:
      "Most likely, yes. Hiram designs and develops SaaS, web apps, mobile apps and internal tools, from product design through to launch. Which of those is closest to yours?",
    actions: ["services", "handoff"],
  },

  // ---- Hiram, and the general questions. ----
  {
    id: "stack",
    intent: "process",
    claim:
      "Hiram builds with React, TypeScript, Tailwind, Vite or Next.js, Postgres through Netlify DB or Supabase, and serverless functions. Design is in Figma. Deployment is on Netlify or Vercel.",
    source: "/#faq",
    verified: V,
    status: "verified",
    match: /\b(stack|tech|technology|technologies|react|typescript|next\.?js|tailwind|postgres|supabase|figma|database|back-?end|code|coding|programming|framework|vercel|netlify)\b/i,
    answer:
      "Hiram designs in Figma and builds in React and TypeScript, usually with Postgres behind it and Netlify or Vercel for hosting the result. You get production code a team can keep building on.",
    actions: ["web-development", "prototype-to-ship"],
  },
  {
    id: "clients",
    intent: "services",
    claim: "Hiram works with both startups and established companies.",
    source: "/#faq",
    verified: V,
    status: "verified",
    match:
      /\b(small business\w*|established compan\w+|corporate|who do you work with|(good|right) fit|solo|freelanc\w*|team size|one person|how many people|your clients)\b/i,
    answer:
      "Hiram works alone, with both founders and established companies. Founders usually need a first version without assembling a team. Companies more often have a product that has drifted. Hiram has also written about when one person is the wrong choice.",
    actions: ["one-person-or-a-team", "case-studies"],
  },
  {
    id: "location",
    intent: "other",
    claim: "Hiram is in New Jersey, on US Eastern time, and works remotely with teams anywhere.",
    source: "/contact",
    verified: V,
    status: "verified",
    match:
      /\bwhere (is|are|do|does) (you|hiram|barsky)\b|\b(your location|based in|remote|remotely|time ?zone|on-?site|new jersey)\b/i,
    answer: "Hiram is in New Jersey, on US Eastern time, and works remotely with teams anywhere.",
    actions: ["about", "contact"],
  },
  {
    id: "about",
    intent: "other",
    claim:
      "Hiram Barsky is a product designer and front-end developer with 15+ years across fintech, healthcare and pharma, working alone from product design through launch.",
    source: "/about",
    verified: V,
    status: "verified",
    match:
      /\b(who (is|are) (hiram|you|barsky|behind)|about (hiram|you|barsky)|background|experience|years|qualified|bio)\b/i,
    answer:
      "Hiram Barsky is a product designer and front-end developer with 15+ years across fintech, healthcare and pharma. One person takes the work from design through to launch, so nothing is lost in a handoff.",
    actions: ["about", "case-studies"],
  },
  {
    id: "work",
    intent: "work",
    claim:
      "Published case studies include DAE Search, HerbaLink, CatchBuddy and the ManuscriptRx concept. HerbaLink, CatchBuddy, Stips, Ring Rival and Fire Lion are live products.",
    source: "/#case-studies",
    verified: V,
    status: "verified",
    match: /\b(work|works|portfolio|case stud\w+|projects?|examples?|shipped|built|samples?|similar|show me|seen|live products?)\b/i,
    answer:
      "Here are two different kinds. DAE Search is an enterprise data search, redesigned so people could trust its results. HerbaLink is a live booking marketplace, designed and built by one person. Tell me what you're making and I can point to something closer.",
    actions: ["case-dae-search", "case-herbalink"],
  },
  {
    id: "services",
    intent: "services",
    claim:
      "Hiram designs and develops SaaS, web apps, mobile apps and internal tools, from product design through React front end, database and launch.",
    source: "/",
    verified: V,
    status: "verified",
    match: /\b(services?|what (do|can|does) (you|hiram|barsky\w*) (do|offer|make|build|help)|offer|help me|can you help|can hiram|do you do|do you|does hiram|can you|develop\w*|design\w*)\b/i,
    answer:
      "Hiram designs and develops SaaS, web apps, mobile apps and internal tools. It's one person, from product design through to launch. What are you working on?",
    actions: ["services", "case-studies"],
  },
];
