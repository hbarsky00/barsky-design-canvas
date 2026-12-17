// CLOSING PARAGRAPHS POINT AT THINGS THAT EXIST (2026-11-25, RESEARCH run).
//
// Twelve posts ended on their last paragraph by naming a case study — "the full
// build is in the Ring-Rival case study" — and none of the twelve contained a
// single internal link; the only hrefs in them were Unsplash photo credits. Of
// the eight case studies named, every one is retired: /project/ring-rival,
// /project/stips, /project/fire-lion, /project/bz-essentials, /project/recast,
// /project/gold2crypto and /project/investor-loan-app all 301 to / in
// public/_redirects. So a reader who finished a post was told to go and read
// something that does not exist, with nothing to click.
//
// Six of those promises had a real destination and now link it: Ring Rival
// (x3) -> ringrival.today, Stips (x2) -> stips.bet, Fire Lion -> firelion.me.
// All three were loaded in a browser on 2026-11-25; the Fire Lion specifics
// (sixteen worlds drawn six at a time, word-spelling evolution, a second game
// mode) are read off firelion.me, not invented. This is also what the site's
// own post argues under "One live link beats ten case studies".
//
// The other six were FLAGGED on 2026-11-25 and finished on 2026-11-27 under
// the authorisation Hiram gave on 2026-11-26. Recast had a real destination all
// along -- recastvid.com, 200 on 2026-11-27, already linked from another post
// in this file and listed in public/llms.txt line 91 -- so it is now a link
// like the first six. Gold2Crypto and ManuscriptRx have no public destination.
// BZ Essentials is a different case and must stay unlinked for a stronger
// reason than a missing URL: public/llms.txt line 97 does list a live one, and
// a future run that finds it there must NOT link it from a post. The host name
// carries the client initials, the client is anonymous on this site by
// agreement, and that line is already the only place the anonymised name is
// tied to it -- linking it from a post would finish the job. Those sentences
// were reworded to
// drop the promise while keeping every claim they already made. Nothing was
// cut. The Investor Loan sentence got the same reword and nothing more: that
// study is deliberately off this site since 2026-09-14 -- do not link it, do
// not re-register /project/investor-loan-app, do not re-add it to any list.
//
// MARKDOWN LINKS THAT NEVER RENDERED (2026-11-27).
//
// Ten links across nine paragraphs were written as markdown -- [text](/path)
// -- inside content injected with dangerouslySetInnerHTML and never passed
// through a markdown parser. So eight live posts printed the raw brackets as
// body text; confirmed on barskydesign.pro before the fix, not just locally.
// check-internal-links could not see them because they were never <a> elements,
// and check-prose-integrity could not either: source and snapshot agreed, both
// were wrong the same way. Fixed per destination rather than by pattern:
// /case-studies/fire-lion -> firelion.me, /case-studies/ring-rival ->
// ringrival.today, /case-studies/dae-search -> /project/dae-search (200),
// /services -> /services. Two had no destination to give: /case-studies/nudgeme
// (x4) 301s to / and has no public URL, and /services#roi-calculator names an
// anchor that does not exist on a page with no calculator anywhere in this
// repo. Both were unwrapped to plain text with every word kept -- the same
// treatment commit c15f7d2f gave the dead /project/* links. Whether the "I
// eventually built a little calculator for it" claim in
// the-business-case-for-design is still true is Hiram's to say, not this
// loop's to rewrite.

// Import blog images
import blogFindingUxJob from '@/assets/blog-finding-ux-job.jpg';
import blogDesignSystems from '@/assets/blog-design-systems.jpg';
import blogCaseStudyWriting from '@/assets/blog-case-study-writing.jpg';
import blogAiInDesign from '@/assets/blog-ai-in-design.jpg';
import blogUserResearchBudget from '@/assets/blog-user-research-budget.jpg';
import blogVisualHierarchy from '@/assets/blog-visual-hierarchy.jpg';

// The seven AI/tooling posts carried forward from main (2026-09-24). They were
// live and indexed off the Aug 7 build; the May 15 restore dropped them, which
// would have 404'd seven indexed URLs on deploy. Covers and inline images came
// across with them under src/assets/blog/.
import claudeStarterCover from '@/assets/blog/ai-claude-starter-cover.jpg';
import claudeStarterInline from '@/assets/blog/ai-claude-starter-inline.jpg';
import promptEngCover from '@/assets/blog/prompt-engineering-cover.jpg';
import promptEngInline from '@/assets/blog/prompt-engineering-inline.jpg';
import aiNativeCover from '@/assets/blog/ai-native-interfaces-cover.jpg';
import aiNativeInline from '@/assets/blog/ai-native-interfaces-inline.jpg';
import modelCompareCover from '@/assets/blog/ai-model-comparison-cover.jpg';
import modelCompareInline from '@/assets/blog/ai-model-comparison-inline.jpg';
import weekendCover from '@/assets/blog/ai-prototype-weekend-cover.jpg';
import weekendInline from '@/assets/blog/ai-prototype-weekend-inline.jpg';
import trustCover from '@/assets/blog/ai-trust-cover.jpg';
import trustInline from '@/assets/blog/ai-trust-inline.jpg';
import figmaProdCover from '@/assets/blog/figma-to-production-cover.jpg';
import figmaProdInline from '@/assets/blog/figma-to-production-inline.jpg';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  coverImage: string;
  coverCaption?: string;
  tags: string[];
  slug: string;
}

const wrap = (intro: string, inline: string, alt: string, caption: string, body: string) => `
  <p>${intro}</p>
  <figure class="my-8">
    <img src="${inline}" alt="${alt}" loading="lazy" width="1280" height="720" class="w-full h-auto rounded-xl shadow-md" />
    <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">${caption}</figcaption>
  </figure>
  ${body}
`;

/**
 * The posts in the order they were written into this file, which is NOT
 * chronological — new posts were appended, so the newest sat at index 38 of 48.
 * Nothing reads this directly. Consume `blogPosts` below, which is sorted.
 */
const postsInFileOrder: BlogPost[] = [
  {
    id: "25",
    title: "A passing check is a claim, not a result",
    excerpt: "Five times this year my own tooling told me something was done when it was not. None of the five looked like a failure. Here is what each one was hiding, and the three questions that catch them without reading any code.",
    author: "Hiram Barsky",
    date: "December 3, 2026",
    readTime: "6 min read",
    coverImage: "/blog/a-passing-check-is-a-claim-cover.jpg",
    coverCaption: "A green check reports that one specific test did not object. Whether it was capable of objecting is a separate question, and it is the one worth asking.",
    tags: ["Shipping", "Process", "Product Development"],
    slug: "a-passing-check-is-a-claim",
    content: `
      <p>If you are paying someone to build software, nearly everything you learn about it arrives as a claim. The build passed. The bug is fixed. The copy is live. You are not positioned to check any of it yourself, so you take the claim and move on, which is the only sensible thing to do with your afternoon.</p>

      <p>I run the checks on my own work, and five times this year they told me something was done when it was not. The useful part is not that they were wrong. It is that none of the five looked wrong. Every one of them looked exactly like success.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">1. The check that could not fail</h2>

      <p>This site runs a TypeScript check before every build, and it had been passing for months. I eventually did the obvious thing and broke the code on purpose: one line assigning the string "nope" to a number.</p>

      <p>It passed.</p>

      <p>The command was pointed at a config file that lists other projects and contains no files of its own, so it compiled nothing and exited zero. That is correct behaviour and completely useless. Pointed at the real project, it reported twelve errors that had been sitting there the whole time.</p>

      <p>Then the part that argues against me: I swept the same pattern across eight other repositories of mine, and every one had the identical no-op command. Every one was genuinely clean underneath it. This site was the outlier, not the pattern. Which is exactly what makes it worth checking, because a pattern that is usually harmless is a pattern nobody looks at.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">2. The gate that stopped working without anyone touching it</h2>

      <p>Another check fails the build if a page ships text that is invisible, which happens when a fade-in animation never fires and the text stays at zero opacity. It was written correctly. It looked for the two things that appear together in the animation library's output: an opacity of zero and a transform.</p>

      <p>Months later, the site's own heading animation was changed to hide text with opacity alone and no transform. The gate kept passing because it was still looking for a pair. The one case that could actually occur on this site was the one case it could not see.</p>

      <p>I proved it by injecting seven stuck words into a page and running the real build. It wrote them into the output and printed "nothing shipped at opacity 0", exit zero.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Nobody edited that gate. The code it was guarding moved, and the gate stayed where it was. Checks rot in place.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">3. The fix that was made to the page and not to the thing machines read</h2>

      <p>Last July I went through this site removing claims I could not support: an hourly rate, a project count, a conversion percentage, a certification I do not hold. I fixed the case studies. I fixed the structured data that search engines read. I did not open the one file sitting behind the homepage questions and answers, because the page looked right.</p>

      <p>Those four invented claims stayed live in the source that answer engines quote back, in machine-readable form, for four more months. They had been noticed twice in that window and written down both times.</p>

      <p>A note in a file that says "this is broken" is not a fix. It is a record that you knew.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">4. The sweep that missed because of one capital letter</h2>

      <p>That same cleanup ran a search across the whole codebase for the old positioning language, and reported it clean. The search was case sensitive. Six more instances were sitting there in a different case.</p>

      <p>One of them was a badge in the header, rendered on all sixty-six pages of the site. No text search I ran matched it. I found it by looking at a screenshot.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">5. The file that survived its own replacement</h2>

      <p>This one is from tonight, which is why I am writing this at all. I replaced a cover image, regenerated the social share card built from it, rebuilt, confirmed the new file was being served at its new address, and reported it done.</p>

      <p>A second copy of the old image existed at a different address, left over from an earlier version of the site. Nothing on the site linked to it. It was still served to anyone who requested it, byte for byte identical to the file I had just retired, hours after I said it was gone.</p>

      <p>The replacement was real. The removal was not, and I had only checked the half I had touched.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Three questions that are hard to answer falsely</h2>

      <p>You do not need to read anyone's code to get better information than "it is done". Three questions do most of the work, and none of them require you to be technical.</p>

      <p><strong>"Can you show me it failing?"</strong> Any check worth trusting can be made to fail on purpose in under a minute. If nobody can demonstrate that, nobody knows whether it works. This is the question that would have caught the first two above, and it is the one I now ask of my own tooling before I believe a clean result.</p>

      <p><strong>"What address did you check?"</strong> Not the local copy, not the staging copy, not the dashboard that reports on the deploy. The live address a customer would hit. Four of the five failures above were invisible locally and visible in production.</p>

      <p><strong>"What else has that shape?"</strong> Almost nothing breaks once. The stale image was one of eight leftovers of the same kind. The missed claim was one of six. A fix that addresses only the instance you reported is a fix with a known remainder, and you are the one who will find the rest.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The tradeoff</h2>

      <p>All of this costs time, and the time is real. Proving a check can fail, checking production rather than the build log, and looking for siblings of every bug roughly doubles what verification costs on a small change. On a one-line copy edit that is not worth it, and I do not do it.</p>

      <p>What it buys is the ability to say a thing is done and have that mean something. That matters most in exactly the situation where it is hardest to afford: a small team, one person doing the work, nobody else reading behind them. There is no second reviewer who will catch this. There is just whether the person doing it checked the half they did not touch.</p>

      <p>I would rather tell you an estimate was wrong than tell you something shipped when it did not. The first one is annoying. The second one is the thing you cannot plan around, because it looks identical to the truth right up until a customer finds it.</p>
    `
  },

  {
    id: "24",
    title: "When One Person Should Build Your Product, and When They Shouldn't",
    excerpt: "A designer then a developer, an agency, or one person who does both? What the handoff actually costs, where one person genuinely wins, and the four situations where hiring me would be the wrong call.",
    author: "Hiram Barsky",
    date: "November 17, 2026",
    readTime: "7 min read",
    coverImage: "/blog/one-person-or-a-team-cover.jpg",
    coverCaption: "Five products designed, built and deployed by one person. The links go to the running software.",
    tags: ["Hiring", "Product Development", "Scope"],
    slug: "one-person-or-a-team",
    content: `
      <p>The question arrives in a few different costumes, but it is always the same question. Do I hire a designer and then a developer? Do I find an agency? Or do I find one person who does the whole thing?</p>

      <p>I am obviously not a neutral party here. I am the third option. So rather than argue for it, I will tell you what the handoff actually costs, where one person genuinely wins, and the specific situations where hiring me would be the wrong call — because those exist, and finding out six weeks in is expensive for both of us.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What a Handoff Actually Costs</h2>

      <p>The usual arrangement splits a product across a researcher, a designer, a front-end developer and whoever owns the deploy. Every one of those boundaries is a place where somebody restates the intent, and what gets dropped in the restating is almost never the pixel. It is the reason.</p>

      <p>A designer decides a field cannot be pre-filled, because pre-filling it would make someone sign off on a value they never actually read. That decision arrives at the developer as an empty input with no default. It is implemented correctly. Then three months later somebody files a ticket complaining the form is tedious, a default gets added, and nobody involved knows what they just undid.</p>

      <p>That is the cost. Not slowness — most teams are fast. The decisions arrive stripped of the thing that made them decisions, and they erode in the order of how inconvenient they are.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">The handoff does not lose the design. It loses the argument behind the design, which is the only part that would have defended it later.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where One Person Is Genuinely Faster</h2>

      <p>The honest mechanism is not that I type quickly. It is that the feedback loop between deciding and finding out closes in minutes instead of sprints.</p>

      <p>When I designed the empty state for a screen and then built that screen, I was the one who discovered the empty state never rendered, because the query returned a row of nulls rather than no rows. In a split team that is a bug report, a triage, a clarification and a fix. For me it was one sitting — and critically, I changed the design, not just the code, because I could see that the state I had drawn was not the state the data could produce.</p>

      <p>That compounds most in the unglamorous places. Error copy that has to be written against the errors the backend actually throws. Loading states sized to how slow the query really is. Permissions, where the design assumes a user can see something and the row-level policy quietly disagrees.</p>

      <p>None of that is visible in a Figma file. All of it decides whether the product feels finished.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where One Person Breaks</h2>

      <p>This is the part most people in my position leave out, so here it is specifically.</p>

      <p><strong>Anything that needs to happen in parallel.</strong> One person is a sequence. If you need an iOS app, an Android app and a web dashboard by the same date, you do not need a generalist, you need three people and someone coordinating them. No amount of tooling converts one person into a team that works simultaneously.</p>

      <p><strong>Real backend depth.</strong> I build the front end, the database and the deploy. That covers a great deal of software. It does not cover a distributed system under genuine load, a data pipeline with compliance-grade lineage, or anything where the hard part lives in the infrastructure rather than the interface. When the difficulty is behind the API, hire for behind the API.</p>

      <p><strong>Operating it afterwards.</strong> A product that needs someone on call is not a solo engagement. I will hand you code you can maintain and a deploy you control, but I am not a 24-hour operations function and you should not buy one from a single person.</p>

      <p><strong>Organisational work disguised as product work.</strong> Sometimes the problem is that four departments disagree about what the tool is for, and the interface is where that disagreement is being fought. That needs someone who can sit in those rooms for months. A build does not resolve it; it just gives everyone a new surface to argue about.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">How to Tell Which One You Have</h2>

      <p>Two questions get you most of the way.</p>

      <p><strong>Where does the risk actually live?</strong> If the risky part is whether people will understand it, adopt it, or trust it enough to act on it, that risk sits in the interface and the decisions behind it. That is the case for one person who owns both. If the risky part is throughput, uptime or data correctness at scale, the risk is somewhere I am not the answer.</p>

      <p><strong>Is this a first version or a tenth?</strong> Early on, the expensive mistake is building a coherent thing nobody wanted. A short loop between deciding and seeing is worth more than specialist depth. Later, when the product is established and the problems are narrow and deep, specialists earn their keep and a generalist starts to be the constraint.</p>

      <p>The useful version of this answer admits it changes. One person is right for a stretch, and then it stops being right, and the honest thing is to say so at that point rather than keep billing.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What I Would Ask on the Call</h2>

      <p>If you are weighing this up, the fastest way through is a conversation where I try to find the reason not to do it. What breaks today. Who is working around the current tool and what they are using instead. What happens if nothing changes for a year. Whether there is an approval chain, and who in it can say no.</p>

      <p>I would rather spend thirty minutes establishing that I am the wrong fit than three months proving it. If that is where it lands, I will tell you what kind of person you actually need, which is usually a more useful outcome than a proposal.</p>
    `
  },
  // --- Carried over from barsky.design when the two sites were consolidated.
  // These eight posts existed only on the domain that now 301s here. Text,
  // headlines and images are unchanged; only the block format was converted.
  {
    id: "bd-1",
    title: "AI ate the entry-level job. Nobody trained the juniors yet.",
    excerpt: "AI didn\u2019t kill junior designers and developers. It killed the boring tasks that used to teach them the job. That gap doesn\u2019t show up this year \u2014 it shows up when there\u2019s no one left to promote.",
    author: "Hiram Barsky",
    date: "August 7, 2026",
    readTime: "4 min read",
    coverImage: "/blog/ai-ate-the-junior-job.jpg",
    coverCaption: "The desks where people used to learn the job by doing the dull parts of it. The bill for skipping that arrives a promotion cycle later.",
    tags: ["Training"],
    slug: "ai-ate-the-junior-job",
    content: `
      <p>Let me just say it: AI didn’t kill the entry-level job. It killed the boring tasks that used to teach entry-level people the job. Those are not the same thing, and mixing them up is how you end up with a team full of seniors and nobody coming up behind them.</p>

      <figure class="my-8">
        <img width="1200" height="801" src="/blog/ai-ate-the-junior-job-body.jpg" alt="Two colleagues sharing a desk, both looking at the same screen" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The part that actually taught the job: someone watching over a shoulder while the dull work got done.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">The busywork was the curriculum</h2>

      <p>Redlining a spec. Wiring up a CRUD endpoint nobody’s proud of. Cropping fifty assets to spec. Running the same QA pass for the third time this sprint. Every senior designer or engineer I know did years of this and complained about every minute of it. But that grind was never just labor — it was how you learned the codebase, the design system, the client’s actual taste versus their stated taste, the fifty small judgment calls nobody writes down. Now a model does that work in ten seconds. Great for velocity. Terrible for anyone who was supposed to be learning from doing it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Nobody notices the pipeline breaking until it’s empty</h2>

      <p>Here’s what makes this dangerous: it doesn’t show up on anyone’s dashboard this quarter. A junior who gets skipped straight to ambiguous, senior-shaped work without the reps to handle it either fakes it, burns out, or quietly leaves the field. A junior who gets nothing to do because a senior just prompts the AI directly learns nothing at all. Either way, the damage is invisible for a couple years. Then it’s 2030, every team wants to hire a senior, and there’s no mid-level bench because nobody spent two years doing the unglamorous work that actually builds instinct. You can’t prompt your way into judgment. It has to be earned slowly, on real stakes, over real time.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Every senior you’ll want to hire in five years is a junior somebody has to actually train today.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">If you’re the junior: stop waiting to be handed reps</h2>

      <p>You can’t out-argue the market. The entry-level tasks that used to teach you the job are gone and they are not coming back. So stop waiting for them and go steal the judgment instead. Ask to sit in on the ambiguous stuff, not just to clean up after the AI’s output. Volunteer for the messy client call, the underspecified ticket, the code review nobody wants to own. That’s exactly the kind of unglamorous, embarrassing-to-ask-about work that taught me how to actually ship a product instead of just describing one — the same instinct that eventually let me take a reminder app from a rough idea all the way to something real people used. Nobody’s going to schedule that growth for you anymore. You have to go find it and ask for it directly.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What the boring work was actually teaching</h2>

      <p>Nobody defends busywork, so let me be precise about what got deleted. Resizing forty screens taught you which decisions repeat and which ones are special. Writing the same spec for the fifth time taught you which parts people actually read. Cleaning up someone else’s file taught you what makes a file survivable six months later. None of that was the stated purpose of the task — it was the residue, and the residue was the training. A model does those jobs in seconds now and leaves no residue behind. That’s the actual loss. Not the hours, the pattern recognition that used to come attached to them.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The gap doesn’t show up on this year’s budget</h2>

      <p>This is why it keeps not getting fixed. Cutting junior hiring looks free right now — output holds, senior people move faster with AI, the numbers look fine. The bill lands in about five years, when the people you would have promoted don’t exist, and the market rate for the seniors you do have goes up because everyone else made the same call at the same time. It’s a slow, collective, entirely predictable mistake, and the teams that skip it will have an unfair advantage they didn’t have to be clever to get. They just had to keep training people while it was unfashionable.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">If you’re the team: build the reps on purpose</h2>

      <p>If you manage people, the old model — throw a junior into the deep end of unstructured grunt work and let osmosis do the rest — doesn’t work anymore, because the grunt work is gone. That means the judgment-building has to become deliberate instead of accidental. Have juniors review the AI’s output before a senior does, and make them defend the call. Put them in design critique arguing for a decision, not just executing one that already got made. Give them real ambiguity early, with an actual human backstop instead of a vibe check. It costs more senior time up front than just letting the model handle it. It is also the only thing that guarantees there’s someone worth promoting in three years.</p>

      <p>AI didn’t lower the ceiling on this industry. It just quietly kicked out the bottom rung of the ladder and nobody replaced it yet. Whoever notices first — and builds a new rung on purpose — is the one who still has a team worth leading when everyone else is wondering where all the good seniors went.</p>
    `
  },
  {
    id: "bd-2",
    title: "What is an AI-first product designer?",
    excerpt: "An AI-first product designer designs the whole experience of a product whose core value comes from AI \u2014 including how the model behaves when it\u2019s confident, uncertain, or wrong \u2014 not just the screens around it. Here\u2019s what the role actually means, and how it differs from traditional UX design.",
    author: "Hiram Barsky",
    date: "July 18, 2026",
    readTime: "4 min read",
    coverImage: "/blog/what-is-an-ai-first-product-designer-hero.jpg",
    coverCaption: "The chip is the part everyone points at. The role is mostly about what the product does when the thing on it is unsure.",
    tags: ["Craft", "AI"],
    slug: "what-is-an-ai-first-product-designer",
    content: `
      <p>Everyone slapped "AI" on their title this year, so let me cut through it. An AI-first product designer designs a product where the AI is the thing — the chatbot, the recommender, the generator, the agent. And I own how the model behaves. Not the engineers. Me. What does it do when it’s confident? When it’s guessing? When it’s confidently, gloriously wrong? That’s the job. Everything else is just screens. Regular UX assumes the thing behind the button is predictable: push it, get the same answer, every time. AI-first throws that out. The system’s a guess machine, and you either design for that or you ship something that falls apart the second it meets a real person.</p>

      <figure class="my-8">
        <img width="1200" height="900" src="/blog/what-is-an-ai-first-product-designer-body.jpg" alt="Hand-drawn mobile wireframes on paper, a pen resting on one screen" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The screens are the visible half. The role is mostly decisions about behaviour that never reach paper.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">AI-first vs. regular UX, the real difference</h2>

      <p>A traditional UX designer maps flows for a system that behaves: same input, same output, clean. I map a system that misbehaves — hands you a plausible answer, sometimes a wrong one, wearing a confidence it never earned. The screens can look identical. The hard part is the stuff the mockup never shows you: the empty state before the model knows anything, the graceful faceplant when it fails, the little signals that tell someone "trust this" or "maybe double-check that one yourself."</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What you actually do all day</h2>

      <p>Four jobs, at the same time. You design the back-and-forth between a person and a model — how they take turns and build up context. You design for failure, because 90% right means one in ten is wrong, and that tenth time is where you keep someone or lose them for good. You design the trust surface — the cues and sources that tell people when to lean in and when to slow down. And you design the loop that makes the whole thing smarter the more it gets used. None of that is decoration. That is the product.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">A demo shows what the AI can do. A product decides what happens when it doesn’t.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Why it’s suddenly its own job</h2>

      <p>For years "AI" in a product was a feature bolted onto a stable core — a smart filter, a suggestion, whatever. Now the model is the core, and the interface is the thin, high-stakes layer between a probability engine and a human who has to trust it. That’s why the designers who are actually good at this sit close to the build. Once you see how the model really behaves (how slow it is, how it fails, what it costs) it changes your design in ways you can’t fake from a pretty static file. And if you can prototype it in real code, you close the gap between what you drew and what actually ships.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">How to tell a real AI-first job from a fake one</h2>

      <p>Half the postings with “AI” in the title are ordinary UX with a model somewhere in the building. One question sorts them: who decides what the product does when the model isn’t sure? If the answer is “the engineers, based on whatever was easy,” it isn’t an AI-first design role. It’s screen design with better branding. Two more that work: who wrote the copy for the failure state, and has anyone on the team looked at real model output at volume — hundreds of rows, not the six that made it into the demo? In a real AI-first role you spend more time reading model output than pushing pixels, because you cannot design for behavior you haven’t watched. If nobody can show you that pile of output, nobody is designing the AI. They’re decorating it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What “design the failure” actually means</h2>

      <p>That phrase gets repeated a lot and changes nothing, so here it is concretely. Take a summarizer. The happy path is a good summary. Now design the other four. The summary that’s subtly wrong in a way the reader can’t catch without the source — so the source goes inline, not behind a click. The input it genuinely can’t handle, where the honest move is refusing out loud instead of guessing quietly. The slow response, which needs to show progress or people assume it broke and hit reload, doubling your bill. And the one where the person simply disagrees, which needs an edit path that doesn’t throw away their work and start over. Four states. None of them are in the pitch deck. All four decide whether someone opens the thing again tomorrow.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Do you actually need one?</h2>

      <p>Quick gut check: if the honest answer to "why is this thing worth using?" is "the AI part," then you need someone who designs the AI part — not a prettier marketing site bolted onto a model. If your demo dazzles and then people bail the first time it whiffs, congratulations, you just found the exact gap <a href="/services" class="text-primary underline underline-offset-2 hover:text-primary/80">this job exists to close</a>. It was never about nicer buttons. It’s about a product people still trust after the shiny wears off.</p>
    `
  },
  {
    id: "bd-3",
    title: "Your portfolio gets read by a robot before a human. Build for both.",
    excerpt: "By 2026, most portfolios are parsed by an AI screener before a person ever opens them \u2014 and the human bar moved from pretty mockups to proof you can ship. Here\u2019s how to build for both readers.",
    author: "Hiram Barsky",
    date: "July 11, 2026",
    readTime: "4 min read",
    coverImage: "/blog/portfolio-proof-not-pictures-hero.jpg",
    coverCaption: "Two screens: the one written to be parsed, and the one that proves the thing runs. The job now needs both open.",
    tags: ["Strategy"],
    slug: "portfolio-proof-not-pictures",
    content: `
      <p>In 2026, the first thing to open your portfolio probably isn’t a person. It’s a bot deciding whether a person ever sees it. Some of this year’s design-hiring writeups put it near 80% — portfolios parsed by an AI screener before a human touches the file. Your hero animation, your grid, the typeface you agonized over for a week? The algorithm doesn’t care. It reads structure, keywords, and evidence. That’s it.</p>

      <figure class="my-8">
        <img width="1200" height="800" src="/blog/portfolio-proof-not-pictures-body.jpg" alt="Someone working at a laptop by a window at dusk, a coffee cup beside it" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Two readers now, and only one of them can be charmed. The other is looking for evidence it can parse.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">Two readers, two jobs</h2>

      <p>So your portfolio has two jobs now, at the same time. The machine reads for signal: what you did, what shipped, what moved. The human, if you clear the filter, reads for judgment — can this person actually think, build, and survive in the real world? Optimize for one and you lose both. A gorgeous case study the parser can’t read never reaches a person. A keyword-stuffed résumé with no proof bores the person it does reach.</p>

      <p>The move isn’t to game the robot. It’s to make one honest thing legible to both: real work, clearly labeled, with evidence attached.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">A portfolio used to be your best screens. Now it’s proof you can turn an idea into something that runs.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Proof means it runs, not that it’s pretty</h2>

      <p>The word running 2026 hiring is proof. Not 'here’s how I’d approach a flow.' Not a screenshot of a screen that never existed. Something a stranger can open and use, right now. The portfolio guides this year all keep landing on the same thing: clickable prototypes, video walkthroughs, and links to stuff that actually works aren’t nice-to-haves anymore. They’re the difference between telling someone how your work behaves and just showing them.</p>

      <p>This is the part AI made non-negotiable. When anyone can generate a gorgeous static mockup in a minute, a gorgeous static mockup proves nothing. What a model can’t fake is a working product with your judgment baked into the hard parts — the empty states, the error states, the moment the AI has no idea what the user meant. I learned how much of the job lives in those edges building a natural-language reminder app: the clean-input demo hid everything that actually mattered.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The parser and the human want opposite things</h2>

      <p>This is the part that trips people up. The screener wants plain text, real headings, and words that match the role — structure it can read without guessing. The human, four seconds later, wants one look that tells them you can finish something. Optimize hard for either one alone and you lose the other. The usual failure is a gorgeous portfolio where the entire story is baked into image files: the parser sees an empty page, and never passes it to the person who’d have liked it. The reverse failure is a wall of keyword-stuffed text that clears the filter and bores the human into closing the tab. You need both, and they’re not actually in conflict — text for the machine, a live link for the person.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">One live link beats ten case studies</h2>

      <p>Case studies describe. A URL proves. Anyone can render a beautiful app that has never existed and never will, and now everyone can, which is exactly why the beautiful render stopped being evidence. A link either loads or it doesn’t. It either works on a phone or it doesn’t. It survives a stranger clicking things in the wrong order or it doesn’t. That’s an unfakeable signal, and it takes about four seconds to check — which happens to be all the attention your portfolio gets on the first pass. If you build one thing this month, build the thing you can hand someone as a link.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What to do about it this month</h2>

      <p>You don’t have to rebuild everything. You have to change what your portfolio is made of. Three moves.</p>

      <p>One: turn at least one case study into a link, not a picture. Take something you’ve made, even something tiny, and get it live at a URL a stranger can open. A working link beats ten polished mockups, because it can’t be faked. The smallest thing I’ve shipped is <a href="https://firelion.me" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-2 hover:text-primary/80">a browser game</a>, and it still opens more doors than any pretty screenshot I’ve ever posted.</p>

      <p>Two: label the work for the machine. Say it plainly, in real text and not buried inside an image: what the problem was, what you did, what shipped. The parser can’t read your captions if they live inside a JPG. Write the sentence a screener needs, and a human will respect it too.</p>

      <p>Three: show the AI in your process, honestly. Not 'AI-powered' slapped on as a badge — the actual workflow. Which tools made you faster, where you started owning the frontend, where your judgment overruled the model. That fluency is what teams are hiring for right now, and it’s the one thing a generic template portfolio can’t manufacture for you.</p>

      <p>The whole field is making the same turn at once: from describing work to proving it. Generation got cheap. Proof got valuable. The designers and developers who feel that early, and rebuild their portfolio around things you can open and use, are the ones who stop getting filtered out before a human ever weighs in.</p>

      <p>Your next portfolio review has two readers: a parser looking for evidence, and a person looking for judgment. Give them the same answer. Show them something that runs.</p>
    `
  },
  {
    id: "bd-4",
    title: "Half of designers now ship AI-written code. Good.",
    excerpt: "The State of AI in Design 2026 report says the designer-who-ships is now the norm. What separates shipped from slop is the taste layer.",
    author: "Hiram Barsky",
    date: "July 8, 2026",
    readTime: "3 min read",
    coverImage: "/blog/designers-shipping-ai-code-hero.jpg",
    coverCaption: "Gradients and blur filters, written out as code. Producing this got cheap; knowing which version to keep did not.",
    tags: ["Training"],
    slug: "designers-shipping-ai-code",
    content: `
      <p>The State of AI in Design 2026 report dropped, and two numbers should stop you cold: 91% of designers now use AI for design work at least weekly (up from 54% a year ago) and half have shipped AI-generated code to production. Not prototypes. Production.</p>

      <p>For years, "should designers code?" was a debate you could safely ignore. It’s over. Not because designers won the argument — because the cost of shipping fell so far the question stopped mattering. I’ve shipped many products this way, from a reminder app to <a href="https://ringrival.today" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-2 hover:text-primary/80">a boxing game</a>. The gap between designing a thing and shipping the thing isn’t a career change anymore. It’s a Tuesday.</p>

      <figure class="my-8">
        <img width="1200" height="801" src="/blog/designers-shipping-ai-code-body.jpg" alt="Syntax-highlighted source code filling a dark monitor, close up" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Generating this is free now. Deciding which version survives is the part that still costs something.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">What changes when generation is free</h2>

      <p>Here’s the uncomfortable half of the good news. When copying is effortless, everyone’s first draft looks like everyone else’s first draft — and the same report shows the best design pulling hard away from that AI sameness. The work that stands out is the work carrying decisions only a human would make. So the value of a designer just moved. Generation is a commodity now. Judgment is the premium.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">AI didn’t lower the bar for shipping. It raised the bar for everything that ships.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">The taste layer</h2>

      <p>Ship AI-written code with no quality gate and you get slop with a deploy timestamp. Across everything I have shipped, my gate settled into four checks, and none are optional. One: does it hold to the system? AI will cheerfully invent a fourth shade of blue and a brand-new button on every screen — audit every output against your tokens or entropy wins. Two: does it feel right? Working code and good-feeling interaction are two different wins, and the gap is usually milliseconds of timing and a pixel of spacing. No model feels that for you. Three: what happens when it breaks? AI writes happy paths. Empty states, error states, ambiguous input — that’s your job, and it’s exactly where trust is won or lost. Four: can everyone actually use it? Generated markup passes a glance and fails a screen reader. Accessibility is an audit, not a vibe.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Shipping code changes what you design, not just how fast</h2>

      <p>The part people miss is that this isn’t only about speed. When the person drawing the interface is the person who has to build it, the design changes. You stop specifying things that are cheap to draw and brutal to implement without noticing. You find out that the elegant transition costs a re-render on every keystroke. You feel the loading state instead of leaving a note about it. That feedback loop doesn’t exist across a handoff, no matter how good the documentation is — and it’s worth more than the hours you save. Designers who build produce different designs, not merely the same designs sooner.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where it goes wrong</h2>

      <p>Two failure modes, both common. The first is shipping generated code you don’t understand, which is fine until it breaks and you can’t fix it — you’ve borrowed velocity against a debt that comes due at the worst moment. The second is quieter and worse: accepting the first thing that works. The model will happily hand you a solution that runs and solves a slightly different problem than the one you had. Nothing crashes, no test fails, and you don’t notice for two weeks. The guard against both is the same and it isn’t glamorous — read what you shipped, and be able to explain why it’s right, not just that it runs.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">How to start this week</h2>

      <p>Haven’t shipped anything yet? Don’t buy a course. Build a thing. Pick something small enough to actually finish and real enough to matter — a calculator for your own workflow, a one-loop game, the tool your team keeps wishing existed. Generate aggressively, then run the gate: system, feel, failure, access. Push it to the web, where a link is your entire distribution plan. The first thing you ship changes how you’re seen in every meeting after it — you stop being the person who describes products and start being the person who makes them exist.</p>

      <p>91% of designers are already using these tools every week. The dividing line isn’t access — everyone’s got the same models. It’s whether there’s a taste layer between the generation and the deploy button. That layer is the job now. Might be the most defensible version of the job design has ever had.</p>
    `
  },
  {
    id: "bd-5",
    title: "Designing AI-first products that actually ship",
    excerpt: "Most AI features stall in the demo phase. Here\u2019s the design discipline that gets them into people\u2019s hands.",
    author: "Hiram Barsky",
    date: "June 18, 2026",
    readTime: "3 min read",
    coverImage: "/blog/designing-ai-first-products-that-ship-hero.jpg",
    coverCaption: "A wall of ideas is where most AI features stop. The discipline is in what comes off it.",
    tags: ["AI Design"],
    slug: "designing-ai-first-products-that-ship",
    content: `
      <p>Every company I talk to has an AI demo. Almost none of them have an AI product. And the gap between those two isn’t technology — the models are ridiculous now. It’s design. And it shows up in the same three places every single time.</p>

      <figure class="my-8">
        <img width="1200" height="900" src="/blog/designing-ai-first-products-that-ship-body.jpg" alt="A hand holding a phone showing a live dashboard, desktop screens behind it" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A demo has to work once. A product has to be predictable about the times it doesn't.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">1. Design the failure, not just the magic</h2>

      <p>A demo has to work once, in front of a friendly crowd. A product has to survive someone typing something half-baked at 11pm. So every AI feature needs an answer to one question before anyone writes a line of prompt: what happens when the model isn’t sure? The pattern that works is confidence tiers — high-confidence input just works, medium confidence asks exactly one follow-up, and genuinely unclear input gets told to rephrase instead of quietly doing the wrong thing. Simple contract. And it’s the whole difference between a feature people lean on and one they quietly stop trusting after a week. I learned that one the hard way building a natural-language reminder app — the clean-input demo hid everything that actually mattered.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">An AI feature earns trust not by being right, but by being predictable about how it handles being wrong.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">2. Ship the layered version, not the perfect one</h2>

      <p>Teams stall when they treat an AI feature as one giant bet that has to be right on day one. Don’t. Design it in layers: a version that works with zero intelligence, then a smarter layer on top, then another. Each layer stands on its own and degrades on its own — so you’ve got something shippable at every stage instead of a two-year roadmap with nothing usable in the middle. And this is a design call, not an engineering one. Figuring out the dumbest useful version of a feature takes more product judgment than dreaming up the smartest one.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Why the demo lied to you</h2>

      <p>Demos work because somebody chose the input. That’s the whole trick, and it isn’t dishonest — it’s just not evidence. Real users paste something half-finished, in the wrong format, at the wrong moment, then walk away mid-task and come back an hour later. The gap between those two worlds is where most AI features quietly die. The fix isn’t more model quality. It’s picking your ugliest realistic input early and designing from that instead of from the clean one. If the experience holds up on the messy input, the clean one takes care of itself. Do it the other way round and you spend the last month of the project discovering that the demo was the only case that ever worked.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ship the boring eighty percent first</h2>

      <p>The impressive twenty percent is what gets you funding. The boring eighty is what gets you used. Loading states, error copy, an empty state that tells someone what to do next, a way to undo, something sensible on a phone held in one hand. None of that demos well and all of it decides retention. I’d rather launch with a narrower feature that handles its edges than a broad one that falls over the first time somebody holds it wrong. You can always add capability. It’s much harder to win back a person who tried your product, hit a dead end with no explanation, and quietly decided it wasn’t serious.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">3. Make the AI invisible</h2>

      <p>The best AI-first products don’t feel like AI products. Nobody using a great natural-language feature is thinking about parsing models — they type 'call mom tomorrow at 5pm' and it’s done. Nobody using great matching is thinking about embeddings — they describe what they want and get it. The second your interface makes someone think about the model, you’ve lost. Sparkle emojis, 'AI-powered' badges, confidence scores bolted onto the UI — that’s the design equivalent of showing users your database schema. The model is plumbing. The promise is the product.</p>

      <p>That’s the whole discipline: design for failure, ship in layers, hide the machinery. None of it needs a research lab. It needs you to treat AI as a material with specific properties (powerful, probabilistic, occasionally dead wrong) and design honestly for all three.</p>
    `
  },
  {
    id: "bd-6",
    title: "Trust is a design material",
    excerpt: "Products don\u2019t fail because they\u2019re wrong. They fail because nobody can defend acting on them. Trust isn\u2019t a feeling you hope for \u2014 it\u2019s a material you design with.",
    author: "Hiram Barsky",
    date: "May 2, 2026",
    readTime: "3 min read",
    coverImage: "/blog/trust-is-a-design-material-hero.jpg",
    coverCaption: "Structure you can see holding itself up. Trust works the same way — built into the thing, not applied afterwards.",
    tags: ["Craft"],
    slug: "trust-is-a-design-material",
    content: `
      <p>The product had the right answer. She still didn’t use it. Nothing errored, nothing crashed — she just paused, second-guessed it, and went and did the work the old way. I’ve watched that exact moment quietly kill more products than any bug: enterprise analysts, people booking a service, developers sizing up a library. Same failure every time. And almost nobody’s looking for it, which is exactly why learning to spot it is one of the highest-leverage skills you can build.</p>

      <figure class="my-8">
        <img width="1200" height="887" src="/blog/trust-is-a-design-material-body.jpg" alt="Someone concentrating at a laptop, lit blue by the screen" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Being right is not the bar. People act on what they can defend to somebody else.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">Correctness isn’t the problem</h2>

      <p>Search results people scroll right past because they can’t tell where the data came from. Marketplaces where the qualified provider goes unbooked because a first-timer can’t tell an expert from a confident hobbyist. AI answers that are correct and ignored anyway. Same missing ingredient every time: the interface hands over information without handing over any reason to believe it. Where’d it come from? Who’s behind it? How fresh is it? What happens if it’s wrong? People are silently asking that at every decision point, and most interfaces answer exactly none of it.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Users don’t act on information. They act on information they can defend — to their boss, or to themselves.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">You design trust in, you don’t bolt it on</h2>

      <p>The fix is never a little "trust" badge slapped on at the end. It’s making the trust signals first-class parts of the core interaction: provenance as a column, not a tooltip; verification as layered, inspectable proof instead of a lonely checkmark; ranking that weighs where information came from, not just how well it matches. When I rebuilt <a href="/project/dae-search" class="text-primary underline underline-offset-2 hover:text-primary/80">an enterprise search experience</a> around exactly this, the win wasn’t prettier results — it was analysts going from forty candidates they couldn’t vouch for to four they could defend in a meeting. That’s the bar: not "can they find it," but "can they defend it."</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Trust is a budget, and every wrong answer spends it</h2>

      <p>People don’t hold a fixed opinion about your product. They hold a balance, and it moves. A useful answer adds a little. A confidently wrong one costs several times what a correct one earned, because now they have to check everything — and checking everything is slower than not using your product at all. That asymmetry is the thing to design around. It means the expensive failure isn’t being wrong; it’s being wrong in a tone that gave no warning. A hedge before a shaky answer costs you almost nothing. A confident sentence that turns out to be false can cost you the account. Spend the hedge.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The cheapest trust signal is showing your work</h2>

      <p>You don’t need a confidence percentage that nobody understands. You need to show where the answer came from, close enough to the answer that a person can check it in one glance and without leaving the page. Sources inline, not behind a click. The actual quoted sentence, not a link to the document it lives in. It sounds almost too plain to matter, and it’s the single change I’ve seen move people from “this is a neat demo” to “I used it to make a decision.” Verifiable beats authoritative, every time — because the person who can check you is the person who can defend using you to their boss.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Why this hits your bottom line</h2>

      <p>Trust is where products quietly bleed value — and where careers quietly stall. The analyst who can’t vouch for the data re-runs the analysis. The customer who can’t verify the provider closes the tab. None of it shows up in an error log, so nobody gets assigned to fix it. Which means whoever learns to treat trust as a material (audited, designed, and tested like any other part of the UI) is delivering value most teams don’t even have a name for. And in a world where AI can spit out a competent interface in minutes, that’s exactly the kind of judgment that doesn’t commoditize.</p>
    `
  },
  {
    id: "bd-7",
    title: "Ship something small: the fastest way to grow in the AI era",
    excerpt: "Not a course. Not a certification. The fastest way to grow as a designer or developer right now is to ship one small thing end to end \u2014 and AI just removed every excuse.",
    author: "Hiram Barsky",
    date: "March 11, 2026",
    readTime: "3 min read",
    coverImage: "/blog/solo-building-with-ai-hero.jpg",
    coverCaption: "One person and one laptop is now enough to finish something small end to end. Starting is the part that stayed hard.",
    tags: ["Workflow"],
    slug: "solo-building-with-ai",
    content: `
      <p>Every designer I talk to is asking the same question, just in different words: how do I stay valuable while AI eats the routine parts of my job? Everyone’s answer is a course, a certificate, a prompt-engineering listicle. Skip all of it. The highest-return move on the table costs nothing and takes a couple weekends: pick something embarrassingly small and ship it — end to end, all the way to a URL a stranger can actually open.</p>

      <figure class="my-8">
        <img width="1200" height="798" src="/blog/solo-building-with-ai-body.jpg" alt="Hands typing on a laptop at a wooden desk, a second screen behind" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A course teaches a tool. Finishing one small thing teaches the judgment the tool can't.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">Why shipping beats studying</h2>

      <p>A course teaches you a tool. Shipping teaches you judgment — and judgment is the part AI can’t commoditize. Take even a tiny product from idea to live and you’re forced through every decision a real product demands: what to cut, what 'done' means, how it should feel, what happens when it breaks, what to call it, how anyone finds it. No tutorial simulates that, because the whole point is living with your own tradeoffs. And AI makes it newly doable solo — it generates the scaffolding, drafts the copy, writes the code you couldn’t, while every decision that makes the thing good stays yours. That split is exactly the skill the next decade pays for.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Keep the scope embarrassingly small</h2>

      <p>The projects that die don’t die from missing talent. They die of fog. If the core of your idea doesn’t fit in one sentence, it’s not scoped yet. A calculator for a workflow you already know. A one-loop game. A tool your team keeps wishing existed. Small isn’t a compromise — it’s the strategy. AI’s speed compounds when the vision is sharp and evaporates when you spend it wandering around in a haze. My own proof run was <a href="https://firelion.me" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-2 hover:text-primary/80">a pair of tiny browser games</a>. Nothing ambitious. Everything instructive.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">AI doesn’t remove the gap between concept and shipped. It removes the excuse for not crossing it.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ship to the web, share the link</h2>

      <p>Where you ship is a design decision, and for a solo builder there’s one right answer: the open web. A link is the whole onboarding — no install, no app-store review, no update cycle. It collapses the distance between 'I made a thing' and 'a stranger is using it,' and that second state is where all the learning lives. Real people typing nonsense into your product at 11pm will teach you more in a week than a year of polishing shots nobody uses.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Pick something small enough to actually finish</h2>

      <p>The mistake isn’t picking something too hard. It’s picking something too big, stalling at sixty percent, and quietly concluding you’re not the kind of person who ships. Small means one screen doing one job, with real data, deployed at a URL a stranger can open. That’s it. Small enough that the interesting problems are in the last ten percent instead of the first eighty. A reminder that actually fires. A calculator that does one calculation properly. Not a platform. Definitely not a marketplace. If you can’t describe it in one sentence without using the word “and,” it’s too big for a first one.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The ugly last ten percent is the entire lesson</h2>

      <p>The tutorial ends when the happy path works. Your education starts right after that. What shows when there’s no data yet. What it says when the request fails. What it does on a phone in one hand. What happens when someone taps twice, or does the steps out of order, or leaves and comes back an hour later. Every one of those is a decision nobody can make for you, and none of them appear in the course you were thinking of buying. Ship one small thing end to end and you’ll have made those decisions for real — which is the difference between having an opinion about product work and having done it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What it does for your career</h2>

      <p>The first thing you ship changes how every room sees you. You stop being the person who describes products and become the person who makes them exist — in interviews, in client calls, in the meeting where someone asks 'could we even build that?' and you’re the one who already knows. Your portfolio stops being pictures of intentions and starts being links that work. In a market where everyone’s résumé says 'AI,' a URL that actually does something is the one credential nobody can fake.</p>
    `
  },
  {
    id: "bd-8",
    title: "Making the business case for design",
    excerpt: "Leaders approve what they can measure. How to put a defensible number on design work.",
    author: "Hiram Barsky",
    date: "January 27, 2026",
    readTime: "3 min read",
    coverImage: "/blog/the-business-case-for-design-hero.jpg",
    coverCaption: "The room where design work gets approved or deferred. Nothing in it responds to taste.",
    tags: ["Strategy"],
    slug: "the-business-case-for-design",
    content: `
      <p>Fifteen years inside PNC, Bank of America, Deloitte, and KPMG taught me something uncomfortable about design: being right isn’t enough, and being loved isn’t either. Budget goes to what gets measured. And design teams, mine included early on, keep walking into budget meetings armed with adjectives.</p>

      <figure class="my-8">
        <img width="1200" height="800" src="/blog/the-business-case-for-design-body.jpg" alt="A hand holding a printed chart over a desk with a calculator and a laptop" loading="lazy" class="w-full h-auto rounded-xl shadow-md" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The numbers are already there. Somebody has to draw the line from the decision to the metric.</figcaption>
      </figure>

      <h2 class="text-2xl font-bold mt-8 mb-4">The numbers exist. Designers just don’t claim them.</h2>

      <p>Design work moves real metrics — I’ve spent a career watching it happen. A 40% engagement boost and 25% satisfaction lift on a banking platform. A 15% error reduction. A 30% satisfaction jump in healthcare. Not one of those numbers announced itself as 'design impact.' Somebody had to draw the line from the design decision to the metric — and if designers don’t draw it, nobody does. The work gets filed as a cost line, and next year’s budget gets smaller.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Good work loses budget fights to weaker work with better spreadsheets.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Model the levers, not the pixels</h2>

      <p>Design’s business case lives in a handful of levers (conversion, retention, support load) and you can model them honestly with an editable projection instead of a promise. Two rules, straight from watching real budget meetings. One: a credible first estimate has to take 30 seconds, because anything that needs an afternoon never gets opened. Two: the output has to be board-ready, because a number only matters if it can travel without you in the room. This annoyed me enough that I eventually built a little calculator for it — but honestly, a napkin works. The discipline is the point, not the tool.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Build the number from what the problem already costs</h2>

      <p>Most design business cases fail because they start from the upside, which nobody believes. Start from the cost that already exists, which nobody disputes. Support tickets about one confusing screen — someone can pull that count. Hours a team spends re-keying data because two systems don’t talk. The percentage of people who start a flow and never finish it. Those numbers are usually sitting in a tool your company already pays for, and nobody has bothered to put them in the same sentence as a design proposal. Once you have the cost of the status quo, your ask stops being “design is valuable” and becomes “this is what it costs to keep the current version.” One of those is an opinion. The other is arithmetic.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Give a range, and show the assumptions</h2>

      <p>A single confident number invites an argument about the number. A range with visible assumptions invites a conversation about the assumptions, which is the conversation you want. Say plainly: if we cut this flow from six steps to three, and completion improves somewhere between two and eight percent, here’s what that’s worth at current volume — and here’s the volume figure I used. Now a finance person can push on your inputs instead of dismissing your conclusion. In fifteen years inside banks I never once saw a CFO reject an estimate for being uncertain. I saw plenty rejected for having no visible math behind them. Uncertainty is normal. Unshowable reasoning isn’t.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What to do in your next budget cycle</h2>

      <p>Before the work: write down which lever the design is supposed to move, and what it’s worth if it moves. After the work: measure it, and say the number out loud, in the room where budgets actually get decided. That’s the whole discipline. Design didn’t earn its seat by being craft. It earns it by being the highest-leverage line item nobody was bothering to measure.</p>
    `
  },

  {
    id: "ai-1",
    title: "Learning AI Design with Claude: A Designer's Starter Kit",
    excerpt: "How to get from zero to shipping AI-assisted design work using Claude as your daily thinking partner.",
    author: "Hiram Barsky",
    date: "June 10, 2026",
    readTime: "7 min read",
    coverImage: claudeStarterCover,
    coverCaption: "The struck line is how most people use a model, and why it stays marginal — opened at the point of difficulty, closed again once the difficulty passes. The line underneath is a different habit, and the habit is what changes the output.",
    tags: ["AI Design", "Claude", "Learning", "Workflow"],
    slug: "learning-ai-design-with-claude",
    content: wrap(
      "Short answer: pick one boring task, give Claude a role/goal/constraint instead of a vague ask, move that workflow into a Project once it's part of your week, then repeat with the next task. Claude is not a magic button — it is a junior collaborator that never gets tired. The designers getting real leverage from it treat it like a teammate with a clear brief, not a search engine you yell at.",
      claudeStarterInline,
      "Designer chatting with Claude AI on a laptop",
      "The difference between a useful answer and a shrug is usually the brief, not the model.",
      `
      <h2 class="text-2xl font-bold mt-8 mb-4">The starter path, in order</h2>
      <ol class="list-decimal pl-6 mb-4">
        <li><strong>Pick one narrow, boring task</strong>: a competitive teardown, an IA audit, empty-state copy, not "help me design."</li>
        <li><strong>Write a three-line prompt</strong>: role, goal, constraint. No vague asks.</li>
        <li><strong>Move it into a Claude Project</strong> once you're running it weekly, so your design system and past decisions persist instead of being re-explained every chat.</li>
        <li><strong>Add the next task</strong> only once the first one feels boring-easy. Compound, don't sprint.</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">Start with one workflow, not the whole toolkit</h2>
      <p>Pick the most boring part of your week (competitive teardown, IA audits, writing empty states) and move only that into Claude. You learn the model's edges faster on a narrow loop than by experimenting everywhere at once.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Give it a role, a goal, and a constraint</h2>
      <p>The three-line opener that changed my output quality: <em>"You are a senior product designer reviewing my flow. Goal: find the two weakest screens. Constraint: explain in one paragraph each, no bullet lists."</em></p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Use projects, not one-off chats</h2>
      <p>Claude's Projects feature lets you upload your design system, brand voice, and past decisions once and reuse them. This is where it stops sounding like generic AI advice and starts sounding like your team.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where to go next</h2>
      <p>Once one workflow feels boring-easy, add the next: research synthesis, copy variants, accessibility passes. Compound, don't sprint.</p>
      `
    )
  },
  {
    id: "ai-2",
    title: "Prompt Engineering for Designers: From Brief to Pixel",
    excerpt: "Prompts are the new design brief. Here is the structure that consistently turns a vague ask into usable output.",
    author: "Hiram Barsky",
    date: "June 5, 2026",
    readTime: "5 min read",
    coverImage: promptEngCover,
    coverCaption: "Both lines are the same request. The struck one leaves every decision to the model, which is why it comes back confident and wrong; the one underneath is the brief, and a brief is what makes the output checkable.",
    tags: ["Prompt Engineering", "AI Design", "Workflow"],
    slug: "prompt-engineering-for-designers",
    content: wrap(
      "Most bad AI output is a bad brief in disguise. Designers already know how to write briefs — we just have to apply that muscle to prompts.",
      promptEngInline,
      "Notebook with prompt templates next to a tablet showing AI-generated UI",
      "Designers already know how to write a brief. A prompt is the same muscle, pointed somewhere new.",
      `
      <h2 class="text-2xl font-bold mt-8 mb-4">Why the brief muscle transfers</h2>
      <p>A brief and a prompt fail the same way. You write what you want, the other side builds something adjacent to it, and the gap between the two is everything you assumed was obvious. The difference is that a person will ask you a clarifying question when the brief is thin. A model will not. It fills the gap with the most statistically ordinary answer available and hands it back with total confidence.</p>
      <p>So the skill is not phrasing. It is noticing what you left out. Every designer who has written a brief for a developer already has this reflex, and most of us stop using it the moment we open a chat window, because the box is small and the reply is fast and it feels like conversation rather than work.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The four-part prompt</h2>
      <ol class="list-decimal pl-6 mb-4">
        <li><strong>Role</strong> — who the model is pretending to be</li>
        <li><strong>Context</strong> — the constraints, audience, brand</li>
        <li><strong>Task</strong> — the one specific thing you want back</li>
        <li><strong>Format</strong> — the shape of the answer (paragraph, table, JSON, Figma description)</li>
      </ol>

      <h2 class="text-2xl font-bold mt-8 mb-4">The context line is where most prompts fail</h2>
      <p>Role and task are easy. People get those right by instinct. Context is the one that gets skipped, and it is the one carrying almost all of the information.</p>
      <p>"Write microcopy for an empty state" produces something generic because the request contains nothing to be specific about. "Write microcopy for the empty state of a practitioner's booking list, before they have been verified, where the blocker is on our side and not theirs" produces something usable, because the constraint that matters is in the sentence. The second version is not a better prompt because it is longer. It is better because it names who is looking at the screen and what is actually true at that moment.</p>
      <p>When I get a bad answer now, I assume the context line is empty before I assume the model is weak.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Treat the first reply as a draft</h2>
      <p>If you accept the first answer, you are using the model at 30% of its capability. Follow up with <em>"now make it shorter,"</em> <em>"now argue the opposite,"</em> <em>"now write it for a skeptical CFO."</em></p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Make it argue against itself</h2>
      <p>The most useful follow-up is not "make it better." It is "now tell me why this is wrong."</p>
      <p>Models are agreeable by default, which means a first draft is optimized to sound acceptable rather than to be correct. Asking for the counter-argument breaks that. You get the objection a stakeholder would have raised in review, two weeks earlier and for free. Half the time the objection is weak and you move on with more confidence than you had. The other half it names the thing you were avoiding.</p>
      <p>This is also the cheapest way to catch a confident error before it reaches a build. I have had <a href="/blog/two-bugs-ai-wrote-that-i-had-to-find" class="text-primary underline underline-offset-2 hover:text-primary/80">bugs survive a review</a> that an argue-the-opposite pass would have surfaced in one line.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Constrain the format or you will get an essay</h2>
      <p>Format is the part designers underuse most, and it is the cheapest lever in the whole prompt. A model with no format instruction defaults to prose, because prose is what most of its training looked like.</p>
      <p>Ask for a table and you can scan it. Ask for exactly five options and you get five, instead of three strong ones padded to feel generous. Ask for the answer as a list of states and you find the states you had not designed yet, which is usually the real reason you opened the window.</p>
      <p>The format you request also changes the thinking. "Explain this flow" and "list every state this flow can be in" are the same question pointed at the same feature, and they come back with different content, not just different shapes.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Save the winners</h2>
      <p>The prompts that work become reusable templates — your personal design system for thinking. Keep them in a Notion page or a Claude Project, not in your scroll history.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Write it somewhere you can see it</h2>
      <p>A prompt typed into a chat box is a sentence. A prompt written in a document is a brief you can edit before anyone acts on it.</p>
      <p>This sounds like a productivity tip and it is actually a quality one. When the prompt is visible in full, the missing context line is obvious, the four parts are visibly four parts, and you catch yourself asking for two unrelated things in one request. When it is in the box, you send it, because the box is designed to be sent.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The tradeoff</h2>
      <p>Good prompting makes you faster at producing plausible work, which is not the same as being faster at producing correct work. The failure mode is new and specific: you write a sharp brief, get a confident answer, and ship it without the review step you would never have skipped if a person had handed you the same thing.</p>
      <p>The brief muscle transfers. So does the editing muscle, and that one is the part worth protecting. More on where that line sits in <a href="/blog/learning-ai-design-with-claude" class="text-primary underline underline-offset-2 hover:text-primary/80">learning to design with Claude</a> and <a href="/blog/the-work-is-deleting-not-generating" class="text-primary underline underline-offset-2 hover:text-primary/80">why the work is deleting, not generating</a>.</p>
      `
    )
  },
  {
    id: "ai-3",
    title: "Designing AI-Native Interfaces: Patterns Beyond the Chatbox",
    excerpt: "The chat bubble is the iframe of the AI era — useful, lazy, and rarely the right answer.",
    author: "Hiram Barsky",
    date: "May 28, 2026",
    readTime: "6 min read",
    coverImage: aiNativeCover,
    coverCaption: "The chat box is where an AI feature goes when nobody decided where it should go. Useful, quick to ship, and almost never the shape of the problem.",
    tags: ["AI UX", "Interface Design", "Patterns", "AI"],
    slug: "designing-ai-native-interfaces",
    content: wrap(
      "Slapping a chat panel on every product is the 2026 equivalent of putting a hamburger menu on every page. AI-native design starts when the model disappears into the workflow instead of demanding its own room.",
      aiNativeInline,
      "Inline AI suggestions inside a document editor interface",
      "The model working inside the document, rather than in a panel waiting to be talked to.",
      `
      <h2 class="text-2xl font-bold mt-8 mb-4">What AI-native actually means</h2>
      <p>The test I use is simple. Take the model out. If the product still makes sense and only does less, the AI was a feature. If the product no longer has a shape, it was AI-native.</p>
      <p>Most things shipped as AI products fail that test, and that is not an insult. A summarise button on a document editor is a good feature. It is just not a new interface, and designing it does not require rethinking anything. The work gets harder when the model owns a step a person used to own, because then the interface has to carry a handoff: what the model did, what it was unsure about, and where the human picks it back up.</p>
      <p>That handoff is the design problem. Every pattern below is one part of it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Inline over modal</h2>
      <p>Suggestions that appear next to the cursor outperform suggestions hidden behind a button — every time we have tested it. Reduce the distance between intent and answer.</p>
      <p>The reason is not that side panels are ugly. It is that a panel makes the user carry the context across the screen themselves. They read the suggestion on the right, hold it in their head, find their place on the left, and apply it. Each of those steps is a chance to decide it was not worth the effort.</p>
      <p>Inline has its own cost, and the cost is interruption. A suggestion that arrives mid-sentence is not help, it is a competitor for the cursor. The version that works waits for a pause, takes one key to accept and one to dismiss, and never shifts the text under the caret. If you cannot make dismissal as cheap as acceptance, build the panel instead.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Generative surfaces</h2>
      <p>Instead of a fixed UI, let the model assemble the surface — cards, forms, tables — based on what the user just asked. This is harder to design but is where the real differentiation lives.</p>
      <p>What you are designing here is not a layout. It is a vocabulary: a small set of components the model may choose from, each with rules about what data it can hold. The model picks and fills. It does not invent.</p>
      <p>Keep that set small deliberately. A model offered twelve component types will use all twelve, and the product stops having a recognisable shape — every answer looks like a different application. Four or five that compose well cover more ground and still read as one product. The <a href="/project/dae-search" class="text-primary underline underline-offset-2 hover:text-primary/80">enterprise search platform I designed</a> worked this way: results assembled themselves around the question instead of pouring every question into the same list.</p>
      <p>The failure mode to design against is not an ugly surface. It is an unpredictable one. If the same question returns a table on Monday and a paragraph on Tuesday, people stop trusting the product's judgment well before they stop trusting its answers. Decide what rules choose each component, write them down, and keep them boring.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">When the chatbox is the right answer</h2>
      <p>The argument above is against chat as a default, not against chat. A text box is sometimes the best interface available, and refusing to use one is its own kind of fashion.</p>
      <p>Chat earns its place when the input space is too large to enumerate. If a user could reasonably want a thousand different things and you cannot guess which, a text field is honest about that and a row of buttons is a lie. The same holds when the task is genuinely conversational — several turns, each depending on the last, where someone is thinking out loud rather than issuing an instruction.</p>
      <p>Chat is the wrong answer when the user knows exactly what they want and the product makes them describe it. Typing "sort this by date, descending" is worse than clicking a column header, and no amount of model quality repairs that. If a control does the job in one click, the control wins.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Confidence as a first-class element</h2>
      <p>Every AI output should ship with a visible signal of how much to trust it. A subtle bar, a citation, a "regenerate" affordance — pick one and use it consistently.</p>
      <p>Consistently is the word that gets skipped. A signal that appears only on the answers you already expected to be weak teaches users nothing, because its absence becomes a claim of its own. Either every output carries the signal or none of them do.</p>
      <p>Mark the specific claim rather than the whole response. Nobody wants to know that a message is eighty percent reliable. They want to know which sentence to re-read before acting on it. <a href="/blog/designing-trust-into-ai" class="text-primary underline underline-offset-2 hover:text-primary/80">How a product behaves when it is uncertain</a> is a large enough problem to have its own post, and it is the one I would get right before anything else here.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Design the wrong answer before the right one</h2>
      <p>Every AI interface has a demo state and a real state. The demo state is the model answering well, quickly, first try. The real state also includes answering slowly, answering partially, answering wrongly with complete composure, and not answering at all. The second list is where the design work lives, and it is the list that gets skipped, because none of it screenshots well.</p>
      <p>Three states are worth building before the happy path. The empty state, which has to teach someone what to ask for without running a tour. The pending state, which needs to show that work is happening and roughly how much is left, because a spinner with no horizon reads as broken after about four seconds. And the recovery state, where a user can see the answer is wrong and has some move available other than giving up.</p>
      <p>I would rather ship a product with an excellent recovery state and an average model than the reverse. <a href="/blog/demo-works-shipping-is-different" class="text-primary underline underline-offset-2 hover:text-primary/80">The distance between a demo that works and a product that ships</a> is mostly made of these three screens.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Put the gate where the cost is</h2>
      <p>None of this is one standard applied evenly. What a wrong answer costs decides how much interface it deserves, and that cost is not constant across a product or across an industry.</p>
      <p>A clumsy sentence in a draft is worth a hedge. Output that a regulator will read is worth a gate, with a named person on it. I designed <a href="/project/email-creation-ai" class="text-primary underline underline-offset-2 hover:text-primary/80">a concept workflow for pharma email production</a> around four real roles and the approval steps the work is legally required to clear, and the interesting constraint was that the AI had to fit inside gates that already existed rather than route around them. <a href="/blog/design-for-the-approval-gates" class="text-primary underline underline-offset-2 hover:text-primary/80">Designing for the approval gates</a> is unglamorous and it is what makes an AI feature shippable somewhere serious.</p>
      <p>Work out what one wrong answer actually costs in your product. If it is cheap, hedge. If it is expensive, gate.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The tradeoff</h2>
      <p>AI-native interfaces are harder to specify and harder to review. A fixed screen can be judged in a Figma file. A surface the model assembles can only really be judged by using it, with real inputs, including the inputs that break it. That makes the work less presentable at exactly the stage where presentability buys budget.</p>
      <p>It also means the prototype has to become real earlier than usual, because what needs evaluating is behaviour across inputs nobody anticipated. That is a large part of why I build what I design instead of handing over a file.</p>
      <p>And none of it makes a product feel more magical. A model that visibly hands work back to a person looks weaker in a demo than one that appears to simply know. That is a real cost, worth taking with your eyes open, because the alternative is a product that is impressive right up until someone depends on it.</p>
      `
    )
  },
  {
    id: "ai-4",
    title: "ChatGPT vs Claude vs Gemini for UX Workflows",
    excerpt: "I ran the same week of design work through all three. Here is where each one actually pulled its weight.",
    author: "Hiram Barsky",
    date: "May 20, 2026",
    readTime: "5 min read",
    coverImage: modelCompareCover,
    coverCaption: "Asking which model is best assumes the answer holds all week. It does not — the useful question is narrower and gets re-asked every time the task changes.",
    tags: ["AI Tools", "Comparison", "Workflow", "AI"],
    slug: "chatgpt-vs-claude-vs-gemini-for-ux",
    content: wrap(
      "Short answer: there is no single best AI model for UX work — Claude wins at structured synthesis and IA, ChatGPT wins at fast generalist ideation, and Gemini wins at reasoning over screenshots. After a week of running the same prompts through all three, my workflow now uses each one on purpose instead of picking one and forcing every task through it.",
      modelCompareInline,
      "Three laptops side by side running ChatGPT, Claude, and Gemini",
      "Three of them open at once, which is the honest setup. The question is never which wins, only which you reach for.",
      `
      <h2 class="text-2xl font-bold mt-8 mb-4">How I ran this</h2>
      <p>This is not a benchmark. I ran the same four tasks through all three over a week of real work: synthesizing a round of messy interview notes into an information architecture, writing microcopy in a fixed brand voice, generating variants for a layout I was stuck on, and auditing a Figma screenshot for hierarchy problems. Same inputs, same day, no retries to make a favorite look good.</p>
      <p>The interesting result was not a winner. It was how consistently each one failed in its own direction.</p>

      <table class="w-full my-8 border-collapse text-left">
        <thead>
          <tr class="border-b-2 border-gray-300">
            <th class="py-3 pr-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Model</th>
            <th class="py-3 pr-4 text-sm font-semibold uppercase tracking-wide text-gray-500">Best for</th>
            <th class="py-3 text-sm font-semibold uppercase tracking-wide text-gray-500">Where it pulls ahead</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-gray-200">
            <td class="py-3 pr-4 font-semibold">Claude</td>
            <td class="py-3 pr-4">Long-form synthesis, IA, brand-voice writing</td>
            <td class="py-3">Refuses confidently when it doesn't know something — a feature, not a bug, once you're relying on the answer</td>
          </tr>
          <tr class="border-b border-gray-200">
            <td class="py-3 pr-4 font-semibold">ChatGPT</td>
            <td class="py-3 pr-4">Code-adjacent design tasks, image generation, fast ideation</td>
            <td class="py-3">The default when you have no opinion yet on which tool to use — fastest at "give me 20 variants"</td>
          </tr>
          <tr>
            <td class="py-3 pr-4 font-semibold">Gemini</td>
            <td class="py-3 pr-4">Reasoning over screenshots and visual QA</td>
            <td class="py-3">Screenshot a Figma file and ask what's wrong with it — image reasoning is where it quietly pulls ahead</td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-2xl font-bold mt-8 mb-4">Claude — the structured thinker</h2>
      <p>Best for long-form synthesis, IA, and writing in a tight brand voice. Refuses confidently when it doesn't know something, which I now treat as a feature.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">ChatGPT — the generalist</h2>
      <p>Fastest at code-adjacent design tasks, image generation, and "give me 20 variants" ideation. The default when I have no opinion on which to use.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Gemini — the multimodal one</h2>
      <p>Best when I am screenshotting a Figma file and asking what is wrong with it. Image reasoning is where it quietly pulls ahead.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Use them like a team</h2>
      <p>I draft in Claude, brainstorm in ChatGPT, and audit visuals in Gemini. The skill is knowing which tool the task wants.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where they actually diverge</h2>
      <p>The marketing differences are not the useful ones. All three write competently, all three will give you twenty layout ideas, and all three can describe a design system back to you. The divergence shows up on the tasks where being wrong is expensive.</p>
      <p>On synthesis, the question is whether the output invents a theme that was not in the notes. On brand voice, the question is whether it holds the voice past the third paragraph or drifts back to its own register. On visual QA, the question is whether it describes what is in the screenshot or what it expects a screenshot like that to contain. Those three failure modes are not interchangeable, and which one you can tolerate depends entirely on what you are doing with the answer.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Confidence is not accuracy</h2>
      <p>The thing I pay most attention to now is what each one does at the edge of its knowledge.</p>
      <p>A model that hedges when it is unsure is doing design work for you, because it is marking the places that need a human. A model that answers smoothly regardless gives you a document with no seams in it, and you cannot tell by reading which sentences to verify. The second is more pleasant to use and considerably more dangerous downstream, which is the opposite of how it feels in the moment.</p>
      <p>This is why I stopped asking which model is best and started asking which one I can audit. That question has a longer answer in <a href="/blog/designing-trust-into-ai" class="text-primary underline underline-offset-2 hover:text-primary/80">designing trust into AI products</a>.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What none of them are good at</h2>
      <p>None of the three know what your users do. They know what users in general are described as doing in text, which reads the same and is not the same thing.</p>
      <p>They also do not know your constraints unless you supply them, and they will not ask. Every one of them will happily design a flow your backend cannot support, your legal team will reject, or your existing design system already solved a different way. That is not a model limitation to wait out. It is the part of the job that stayed yours, and it is most of the reason <a href="/blog/taste-is-the-whole-job" class="text-primary underline underline-offset-2 hover:text-primary/80">taste is still the whole job</a>.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The tradeoff</h2>
      <p>Running three tools costs you context switching and three subscriptions, and the honest version is that one tool used well beats three used carelessly. The reason I still keep all three open is narrower than it sounds: I want a second opinion available on the tasks where I cannot easily check the first one myself.</p>
      <p>If you are picking one, pick the one whose failure mode you can live with. That is a more useful question than which benchmarks better, and it is the only one whose answer changes depending on who is asking.</p>
      `
    )
  },
  {
    id: "ai-5",
    title: "Building Your First AI-Powered Prototype in a Weekend",
    excerpt: "A two-day plan to go from idea to a working AI prototype your users can actually click through.",
    author: "Hiram Barsky",
    date: "May 12, 2026",
    readTime: "9 min read",
    coverImage: weekendCover,
    coverCaption: "The struck line is why most prototypes stay ideas. Two days is not enough to build the product, which is the point — it is enough to build the thing people can click.",
    tags: ["Prototyping", "AI", "Hands-on"],
    slug: "ai-powered-prototype-weekend",
    content: wrap(
      "You do not need an engineering team to test an AI idea anymore. A weekend, an API key, and a willingness to break things is enough to ship a prototype real users can react to.",
      weekendInline,
      "AI-powered mobile app prototype shown on two phone screens",
      "Rough, running, and in front of someone by Sunday. That beats a polished thing nobody has reacted to.",
      `
      <h2 class="text-2xl font-bold mt-8 mb-4">Saturday — define the bet</h2>
      <p>Write one sentence: <em>"I believe [user] will [behavior] if we [AI capability]."</em> That sentence is the only spec you need. Everything else is in service of testing it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Saturday afternoon — pick the cheapest scaffold</h2>
      <p>Lovable, v0, or a Replit template will get you a working chat-style frontend in an hour. Do not build auth, do not style, do not optimize.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Sunday — design the failure modes</h2>
      <p>This is the part that separates a demo from a prototype: what happens when the model is wrong, slow, or refuses? Design those states deliberately. They are the actual experience.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Sunday night — put it in front of someone</h2>
      <p>A prototype no one touches is just a project. Even one user session will tell you more than another day of polish.</p>
      `
    )
  },
  {
    id: "ai-6",
    title: "Designing Trust into AI: Handling Hallucinations and Uncertainty",
    excerpt: "Users do not lose trust when AI is wrong. They lose trust when it is wrong and pretends to be sure.",
    author: "Hiram Barsky",
    date: "May 4, 2026",
    readTime: "5 min read",
    coverImage: trustCover,
    coverCaption: "Being wrong is survivable and expected. The struck line is the failure everyone designs for; the line underneath is the one that actually costs you the user.",
    tags: ["AI Trust", "UX Patterns", "Hallucinations", "AI", "Trust & Safety", "Product Design"],
    slug: "designing-trust-into-ai",
    content: wrap(
      "Every AI-powered product I have shipped lives or dies on one design decision: how it behaves when it is uncertain. Get this right and users forgive almost anything else.",
      trustInline,
      "AI response UI showing citations, confidence indicator, and regenerate button",
      "A confidence signal and a way to try again — both built for the moment the model is unsure, which is the moment that decides the rest.",
      `
      <h2 class="text-2xl font-bold mt-8 mb-4">What users actually punish</h2>
      <p>I have watched people shrug off an AI getting something badly wrong, and watched the same people abandon a product over a smaller mistake a week later. The difference was never the size of the error. It was whether the interface had given them any reason to doubt the answer before they acted on it.</p>
      <p>A wrong answer that arrived with a hedge is a draft. The same wrong answer set in the same confident type as every correct one is a broken promise, because the product spent credibility on something it had no business being sure about. That credibility is a budget, and every confident-looking response spends a little of it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Show your sources</h2>
      <p>Linked citations cut perceived hallucination rates dramatically — not because the answers are better, but because users can verify them in one click.</p>
      <p>The word doing the work there is perceived. The model is exactly as wrong as it was before. What changed is that a user can settle their own doubt in two seconds instead of carrying it around for the rest of the session.</p>
      <p>Most people never click. That is fine, and it is not the point. The link is a standing offer, and the offer is what makes the answer feel checkable at all. <a href="/blog/verification-is-a-door-not-a-sticker" class="text-primary underline underline-offset-2 hover:text-primary/80">A citation nobody opens still does its job</a>, as long as it would have held up if they had.</p>
      <p>Make them real links to real sources. A fabricated citation is worse than no citation, because now you have been caught twice.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Make uncertainty visible</h2>
      <p>A small "draft" label, a softer color, or a "double-check this" tag costs you nothing and buys users a mental model that matches reality.</p>
      <p>The common mistake is treating confidence as one number to display across the whole response. Users do not want a percentage. They want to know which sentence to re-read. Mark the specific claim, not the message.</p>
      <p>Be honest about the limit of this. On a side project of mine the model had to generate events with dates attached. It never once signalled uncertainty. It simply did not know what day it was, and produced things that had already expired, written with total composure. No confidence indicator would have caught that, because the model was not uncertain. It was wrong and calm.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Check the output against something that is not the model</h2>
      <p>Uncertainty UI tells a user to be careful. It does not make the output correct, and the two get confused constantly. Anything with a verifiable shape — a date, a price, a name, a reference, a dosage — should be checked by your code before it reaches the screen.</p>
      <p>The fix on that dates project was about three lines. Put today's date in the prompt, then discard any generated date that is already in the past. The model never improved. The product stopped shipping expired work. <a href="/blog/two-bugs-ai-wrote-that-i-had-to-find" class="text-primary underline underline-offset-2 hover:text-primary/80">Most of the AI bugs I have had to find</a> were this kind: not a reasoning failure, just nobody checking a value that was trivially checkable.</p>
      <p>This is the least interesting part of designing an AI product and the part that moves the number.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Put a gate where the error is expensive</h2>
      <p>Not every wrong answer costs the same. A clumsy sentence in a draft email costs nothing. The same system writing to physicians in a regulated market costs a great deal, and the design question stops being how to signal doubt. It becomes who signs this before it leaves the building.</p>
      <p>I designed an AI-assisted email workflow for pharma where medical and regulatory review was not a feature bolted on at the end. It was the spine of the thing. The roles already existed and the approval gates already existed; the work was making the AI fit inside them instead of routing around them. <a href="/blog/design-for-the-approval-gates" class="text-primary underline underline-offset-2 hover:text-primary/80">Designing for the approval gates</a> is unglamorous and it is what makes an AI feature shippable in a serious industry.</p>
      <p>Work out what one wrong answer actually costs in your product. If it is small, hedge. If it is large, gate.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Always offer an exit</h2>
      <p>Regenerate, edit, escalate to a human — pick at least one. Trapped users churn.</p>
      <p>Trapped means the user can see the answer is wrong and has no move available. No way to correct it, no way to ask differently, no way to reach a person. That is the moment they decide the product is not for them, and it is a harder moment to recover from than the error that caused it.</p>
      <p>Editing is the exit people reach for most and the one most often missing. Treat the output as a first draft in a field the user owns, rather than a verdict in a box they can only accept or throw away.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The tradeoff</h2>
      <p>Confidence UI makes the product feel less magical. That is fine. Magic that backfires is worse than honesty that holds up.</p>
      <p>You will be asked to take the hedges out. Certainty demos better, and next to a competitor who shows none of their doubt your product can look like the weaker one. That competitor is making a promise on behalf of a model that cannot keep it.</p>
      <p>Pick the version you can still defend after it has been wrong in front of a customer. It will be.</p>
      `
    )
  },
  {
    id: "ai-7",
    title: "From Figma to Production with AI: A Modern Designer's Stack",
    excerpt: "The handoff is dead. Here is the AI-assisted stack I use to ship designs straight into a live React app.",
    author: "Hiram Barsky",
    date: "April 25, 2026",
    readTime: "8 min read",
    coverImage: figmaProdCover,
    coverCaption: "The struck line is the step where a design stops matching what ships and nobody can say exactly where it diverged. Removing the step is cheaper than policing it.",
    tags: ["Workflow", "Figma", "React", "AI Tools"],
    slug: "figma-to-production-with-ai",
    content: wrap(
      "The classic handoff, where a designer ships a Figma file and a dev rebuilds it from scratch, is the most expensive ritual in software. AI tools finally let designers close that loop themselves.",
      figmaProdInline,
      "Figma design on one screen and rendered React app on the other",
      "The design and the running build on one desk. The trip between them is the ritual this is trying to end.",
      `
      <h2 class="text-2xl font-bold mt-8 mb-4">Design in Figma, structure for code</h2>
      <p>Name your layers like a developer would name components. Auto-layout everything. The cleaner your file, the better AI translates it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Translate with Lovable or v0</h2>
      <p>Drop the screenshot in, describe the behavior, and you get a React component you can edit in plain English. Treat the first pass as scaffolding, not the final product.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Iterate with Claude or Cursor</h2>
      <p>Refinements (accessibility, responsive states, animations) happen in conversation now. "Make the empty state friendlier" is a real instruction.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What you give up</h2>
      <p>You lose some of the engineering rigor a senior dev would catch. You gain the ability to ship a working version while the spec is still warm. For most products at most stages, that trade is worth it.</p>
      `
    )
  },
  // The 23 posts written in August 2026, added 2026-09-21. They sit ahead of the
  // May 18 posts because the list is date-sorted where it renders.
  {
    id: "23",
    title: "A Filter Nobody Opens Isn't a Feature",
    excerpt: "Some content is global, some is regional. Putting that in a filter menu means the one person who most needs it never sees it, because they never opened the menu.",
    author: "Hiram Barsky",
    date: "August 27, 2026",
    readTime: "4 min read",
    coverImage: "/images/bz-essentials/home.webp",
    coverCaption: "The portal's front door. The regional rule this post is about applies to every screen behind it, not just the one with the filter on it.",
    tags: ["Enterprise", "Information Architecture", "UX"],
    slug: "a-filter-nobody-opens",
    content: `
<p>I was building an internal knowledge portal from a client spec. Somewhere in the requirements was a line that looked routine: some documents apply globally, some apply only to the US.</p>

<p>The obvious way to build that is a filter. Add a region control to the search page, default it sensibly, done in an afternoon. I nearly did exactly that.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">The Person Who Needs It Never Opens the Menu</h2>

<p>Here's what stopped me. Think about who actually gets hurt by regional content being wrong. It isn't the person carefully working through search filters. That person is already being deliberate, and they'll spot the mismatch.</p>

<p>It's the person who got a link in Slack. They click it, they land on a document, they read it, they follow it. They never touched search. A filter on the search page does nothing for them at all, because they never went near it.</p>

<p>So the thing I'd have shipped would have protected the users who needed it least, and left the ones who needed it most exactly where they started. It would also have looked complete on a requirements checklist, which is the part that bothers me.</p>

<figure class="my-8">
  <img src="/images/bz-essentials/domain.webp" alt="A domain landing — four categories with counts that are computed through the region lens, so they change when you switch" class="w-full rounded-xs" width="1500" height="1197" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Every count on this page is computed through the region lens, so they change when you switch. A number that lies is worse than no number.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">A Lens Instead</h2>

<p>What I built instead is a lens over the whole application. You set your region once, in the header, and every surface reads through it: the counts on the category cards, the featured lists, the search results, the badge on an individual document. There's nowhere you can be where it isn't applied.</p>

<p>That's a small technical change. It's a context provider rather than a prop, and one function decides visibility. The design decision is where to put the control. Writing it is the easy half.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">The Rule Is Where It Gets Interesting</h2>

<p>The naive version of that function is an equality check: show this document if its region matches mine. Write that and switching to US empties most of the portal, because the bulk of the content is shared and shared content is tagged neither Global nor US.</p>

<p>So content gets three states, not two, and the rule reads: visible if it's tagged Both, or if it matches the region you're in. Now switching to US <em>adds</em> the US-specific material on top of everything shared, instead of hiding the portal. That's what people expect, and it's one clause different from the version that breaks.</p>

<p>I'd argue that's the whole shape of this kind of problem. The technical part is trivial and the two versions look nearly identical in a diff. One of them makes the product feel broken, and you only find out which by using it as somebody who doesn't already know where everything is.</p>

<figure class="my-8">
  <img src="/images/bz-essentials/search.webp" alt="Faceted search — business area, region, document type and status filtering a live result count" class="w-full rounded-xs" width="1500" height="1354" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Search is where the filter would have lived. It's still here, for the people who came looking, which was never the group at risk.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">What Transfers</h2>

<p>Any time you're about to put a scoping control in a filter menu (region, permission, team, environment, tenant), ask who gets hurt when it's wrong, and then ask whether that person ever opens filters. If the answer is no, a filter isn't the feature. It's a place to put the feature so it looks handled.</p>

<p>The full build around that filter included the information architecture and the design system it runs on.</p>
    `,
  },
  {
    id: "14",
    title: "The Work Is Deleting, Not Generating",
    excerpt: "AI made producing screens almost free. That moved the bottleneck from making things to deciding which ones to throw away, and no model will do that part for you.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "5 min read",
    coverImage: "/images/ringrival-glassjoe-idle.webp",
    coverCaption: "Glass Joe, the first fighter through the rig — flat blocks and wedge arms. Almost everything after this was subtraction.",
    tags: ["AI", "Product Design", "Shipping"],
    slug: "the-work-is-deleting-not-generating",
    content: `
<p>Generating things is no longer the hard part. Describe a screen and you get a screen. Describe a feature and you get a feature. The constraint that shaped design work for twenty years, that making things was slow and expensive, is largely gone.</p>

<p>What replaced it's worse to sit with, because it doesn't look like work. The bottleneck now is judgement: deciding which of the things you can have, you should actually keep.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Twenty-Two Seconds of Nothing</h2>

<p>I built a boxing game for the mobile web. The first version opened with a splash screen, then a mode select, then a fighter select, then a tutorial. Every one of those was reasonable. Every one existed in games I had played.</p>

<p>It took <strong>twenty-two seconds</strong> from tapping the link to throwing a punch. On a phone, from a link someone sent you, twenty-two seconds is an eternity. People were leaving before the game started.</p>

<p>I deleted all four screens. Time to first punch went to <strong>six seconds</strong>. Nothing was added. The game got better by having less of itself in the way.</p>

<figure class="my-8">
  <img src="/images/ringrival-sprite-sheet-1.webp" alt="Ring Rival sprite sheet — one sheet per fighter, every frame in a fixed grid" class="w-full rounded-xs" width="1100" height="1100" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">One sheet per fighter, every frame in a fixed grid. Generating these was the cheap part. Deciding which frames survived took weeks.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Model Will Happily Build All Four</h2>

<p>Here's the part that actually matters now. If I had asked for a splash screen, a mode select, a fighter select and a tutorial, I would have got all four, quickly, and they would have been fine. The model has no opinion about whether they should exist.</p>

<p>It can't tell you that a fighter select is dead weight when there are three fighters and the first one is the obvious choice. It can't tell you that a tutorial is an admission the controls aren't obvious. Those are judgements about a specific product for specific people, and they only come from watching someone use the thing.</p>

<figure class="my-8">
  <img src="/images/ringrival-vonkaiser.webp" alt="Von Kaiser on the shared rig at heavier proportions — the test that proved fighters could be data" class="w-full rounded-xs" width="1920" height="1333" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Von Kaiser on the same rig at heavier proportions. Once a second fighter held, fighters could be data instead of drawings.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Cheap Generation Makes Deleting Harder</h2>

<p>There is a trap in this. When something took two days to build, cutting it was easy, because you could see the cost of keeping it. When it took ninety seconds, it feels free to leave in. It's not free. The user pays for it in attention every single time.</p>

<p>So the discipline I've ended up with is the opposite of what the tools encourage. Generate freely, because it costs nothing. Then be ruthless, because the thing that costs is the shipped surface area, and that hasn't got cheaper at all.</p>

<p>The full build, sprite pipeline and opponent behaviour and the parts AI genuinely couldn't do, is in <a href="https://ringrival.today" class="text-primary underline underline-offset-2 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Ring Rival</a> itself — free in a browser, and what you play is what survived the cutting.</p>
`
  },
  {
    id: "15",
    title: "When Trust Is the Product, It Can't Be a Feature",
    excerpt: "Getting two strangers to agree to meet at a park is easy. Getting them to feel fine about it is the entire product, and it's not something you bolt on near the end.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "5 min read",
    coverImage: "/images/catchbuddy-hero-landing.webp",
    coverCaption: "CatchBuddy's front door. Getting two strangers to a park is the easy half; this post is about the other one.",
    tags: ["Product Design", "Trust & Safety", "Shipping"],
    slug: "when-trust-is-the-product",
    content: `
<p>Most products treat safety as a section. There's a settings page, a reporting flow, a policy document nobody reads, and everyone agrees it's important in the way people agree flossing is important.</p>

<p>That works right up until trust <em>is</em> the thing you're selling. Then it stops being a section and becomes the shape of every screen.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">The Real Problem Was Never Scheduling</h2>

<p>I built an app for pickup sports. The obvious framing is logistics: who is playing, where, at what time. Calendars, notifications, a map.</p>

<p>That framing is wrong. Scheduling is genuinely easy, and the existing apps do it fine. The reason nobody uses them is that they assume you want a season, with a commitment and a recurring team and a roster. Most people want a game on Saturday.</p>

<p>Strip that away and what is left is the actual problem: <strong>two strangers agreeing to meet at a park, and both of them feeling fine about it.</strong> Everything else is a detail of that.</p>

<figure class="my-8">
  <img src="/images/catchbuddy-find-players.webp" alt="Find Players — match scores shown on each player card" class="w-full rounded-xs" width="1946" height="1404" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Match scores on the player cards. The label used to say Matches, and testers read it as a dating app every single time.</figcaption>
</figure>

<figure class="my-8">
  <img src="/images/catchbuddy-signup-minor-gate.webp" alt="CatchBuddy sign-up with the 13+ age gate, the first checkpoint in the minor-protection flow" class="w-full rounded-xs" width="1076" height="1398" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The 13+ gate at sign-up. Safety that arrives in v1 shapes the product. Safety bolted on later is a settings screen nobody opens.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">What That Changes</h2>

<p>Once you accept that, design decisions stop being about efficiency and start being about reassurance. Who is this person. Have they shown up before. Is this a public place. What happens if it goes badly.</p>

<p>None of those questions are answered by a faster flow. Some of them are answered by a <em>slower</em> one, a step that exists purely so the person on the other side has something to go on.</p>

<p>That is the part that gets cut in a normal design review, because it looks like friction and friction is the enemy. It's only the enemy when the thing you're optimising for is speed. Here the thing being optimised is somebody's willingness to get in the car.</p>

<figure class="my-8">
  <img src="/images/catchbuddy-choose-park.webp" alt="Choose a Park — a curated list with distance and amenities, not a drop-a-pin map" class="w-full rounded-xs" width="1940" height="1396" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A curated list of parks with distance and amenities. You can't drop your own pin, and the restriction is the feature.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Test</h2>

<p>The question I kept coming back to wasn't "is this easy" but "would I send my kid to this". That's a harder bar and it rules out designs that test well on every conventional metric.</p>

<p>If trust is the product, the honest version of your roadmap has safety at the top and the clever features underneath. Most roadmaps have it the other way round.</p>

<p>The specifics, the age gate and what I cut and what testers skipped every time, are in the <a href="/project/catchbuddy" class="text-primary underline underline-offset-2 hover:text-primary/80">CatchBuddy case study</a>.</p>
`
  },
  {
    id: "16",
    title: "If You Make People Do Maths, They Guess or They Leave",
    excerpt: "A price of 67\u00a2 tells you the odds are 67%. Almost nobody works that out in their head, and the ones who try get it wrong. Do the arithmetic for them.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "4 min read",
    coverImage: "/images/stips/markets-board.webp",
    coverCaption: "A board of prices. Every one of them is a probability, and almost nobody converts it in their head.",
    tags: ["Product Design", "Fintech UX", "Shipping"],
    slug: "if-you-make-people-do-math",
    content: `
<p>A prediction market answers one question: how likely is this? The price is the answer. A share at 67¢ pays out $1 if the event happens, so the market is telling you it thinks there's a 67% chance.</p>

<p>That is elegant, and it's why the whole mechanism exists. It's also arithmetic, and arithmetic is where products lose people.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Every Interface I Opened Looked Like a Terminal</h2>

<p>Order books. Spreads. Share counts. Position sizing. The underlying question is simple, how likely is this, and the screen in front of you is anything but. People leave before placing anything, and the ones who stay are the ones who already knew.</p>

<p>Everyone calls that a learning curve and bolts on a tutorial. It's not a learning curve. It's the product asking you to do a calculation it could have done itself.</p>

<figure class="my-8">
  <img src="/images/stips/order-ticket.jpg" alt="Order ticket — $75 on Yes, showing $111.94 back and $36.94 profit before you commit" class="w-full rounded-xs" width="1600" height="900" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">$75 on Yes, and the panel has already worked out $111.94 back with $36.94 of profit. Nobody should do that arithmetic in their head.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Show the Answer, Not the Inputs</h2>

<p>So the order ticket does the work. Pick Yes, put <strong>$75</strong> on it, and the panel tells you what happens: <strong>$111.94 back if you're right, $36.94 of that's profit.</strong> Not a share count. Not a spread. The two numbers you actually wanted.</p>

<p>Nobody should have to work out what 67¢ a share means for their stake. If you make them, they guess, or they leave. Both are your fault.</p>

<figure class="my-8">
  <img src="/images/stips/markets-board.webp" alt="The Stips board — price, close date and volume on every card, so the odds read without arithmetic" class="w-full rounded-xs" width="1600" height="900" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Price, close date and volume on every card, so the odds read at a glance instead of after a calculation.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">This Generalises Further Than Finance</h2>

<p>Anywhere your interface shows a rate, a ratio, a per-unit price or a percentage, ask what the person is actually going to do with it. Usually they're going to multiply it by something to get a number they care about. You already know both values. Show them the result.</p>

<p>The unit price is for comparing. The total is for deciding. Most screens show the first and make you derive the second.</p>

<p>How the board, the market page and the ticket fit together is easiest to see in <a href="https://stips.bet" class="text-primary underline underline-offset-2 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Stips</a> itself: open a market and the ticket does the arithmetic in front of you, before you commit.</p>
`
  },
  {
    id: "17",
    title: "Finding the Data Is Half the Job",
    excerpt: "An analyst searches for revenue and gets forty results. The search worked. The next twenty minutes, deciding which table to trust, is the part nobody designed.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "5 min read",
    coverImage: "/images/dae-search/hero.webp",
    coverCaption: "Enterprise search rebuilt around whether you can trust a result, rather than how relevant it is.",
    tags: ["Enterprise UX", "Product Design", "Search"],
    slug: "finding-the-data-is-half-the-job",
    content: `
<p>Enterprise search gets measured on relevance. Did the right rows come back, how fast, ranked how well. By that measure the system I was asked to look at worked fine.</p>

<p>It was still costing people their afternoons.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Forty Results Is Not an Answer</h2>

<p>An analyst searches <em>revenue</em> and gets <strong>forty results</strong> back. Then the real work starts. Which table is current. Which one was deprecated but never deleted, which the finance team actually uses, and whether any of them carries the definition of revenue this question needs.</p>

<p>That is <strong>twenty minutes</strong> of asking colleagues, opening tables, and eventually picking one on a hunch. The search took half a second. The decision took the rest of the morning.</p>

<figure class="my-8">
  <img src="/images/dae-search/the-problem.webp" alt="An advanced search panel: a prompt to start typing, one diagnosis filter chip, and a count of 15 matching data assets" class="w-full rounded-xs" width="1302" height="710" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A filter chip and a count of matching assets. Nothing here says which of them is current, who owns it, or whether you can use it, and that is the decision the analyst is stuck on.</figcaption>
</figure>

<figure class="my-8">
  <img src="/images/dae-search/what-i-built.webp" alt="The DAE Search process flow — nine steps from login through advanced search to the related content for one asset" class="w-full rounded-xs" width="1024" height="576" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Nine steps from login to knowing anything real about one asset. Everything after “Results” is the analyst deciding what to trust.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Trust Is a Design Problem, Not a Data Problem</h2>

<p>The instinct is to fix this upstream, with better governance, cleaner catalogues, someone to deprecate old tables properly. Worth doing, and it never finishes. Meanwhile the analyst still has forty results.</p>

<p>The design answer is different: put the trust signals <em>on the result</em>, where the decision is being made. How fresh is it. Who owns it. How many people query it. Is it certified. Does it look abandoned.</p>

<p>None of that's new information. It exists in the metadata already. It was just kept somewhere the person deciding never looked.</p>

<figure class="my-8">
  <img src="/images/dae-search/decisions-1.webp" alt="Hand sketches of advanced search — the multi-term modal, data-asset selection, and the results table they feed" class="w-full rounded-xs" width="1733" height="1274" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Sketching how much could sit in the list before it stopped being a list: multiple terms, selected entities, meta tags carried onto the result.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Question Behind the Question</h2>

<p>Every search interface assumes the user's question is "where is it". Often the real question is "which of these should I believe". Those need different screens.</p>

<p>If your users routinely find something and then go and ask a human whether to trust it, that conversation is a missing feature.</p>

<p>What I built, the two calls that changed it, and what I got wrong are in the <a href="/project/dae-search" class="text-primary underline underline-offset-2 hover:text-primary/80">DAE Search case study</a>.</p>
`
  },
  {
    id: "18",
    title: "Verification Is a Door, Not a Sticker",
    excerpt: "Most directories let anyone list, then put a badge on whoever checked out. Flipping that, nobody is visible until they're verified, gives you a smaller catalogue and a far more honest one.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "5 min read",
    coverImage: "/images/herbalink/herbalist-directory.webp",
    coverCaption: "A directory where verification is the entry condition. Everything visible here already passed it.",
    tags: ["Trust & Safety", "Product Design", "Healthcare"],
    slug: "verification-is-a-door-not-a-sticker",
    content: `
<p>There are two ways to handle verification in a marketplace, and they look similar on a feature list.</p>

<p>The common one: anyone can list, and the ones who pass a check get a badge. The catalogue is big, and the reader does the sorting.</p>

<p>The other one: nobody is visible until they're verified. The catalogue is smaller, and the platform does the sorting.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Why the Badge Fails</h2>

<p>A badge assumes the reader knows what its absence means. They do not. An unbadged listing reads as "not checked yet", not as "we couldn't confirm this person is who they say they are".</p>

<p>Worse, it puts the judgement back on the person least equipped to make it. In a health category, that person came to you <em>because</em> they couldn't tell the difference. Handing them a mixed list and a badge system is handing back the exact problem they arrived with.</p>

<figure class="my-8">
  <img src="/images/herbalink/mobile-booking-guided.webp" alt="Booking on mobile — one guided question replaces the filter panel" class="w-full rounded-xs" width="1170" height="1210" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">One guided question in place of a filter panel. Filters assume you already know what you need, which is the reason you're here.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">I Tested It the Other Way</h2>

<p>I tried adding a couple of hundred unverified practitioners to see how the product felt with a fuller catalogue. It felt worse. Every listing now needed a judgement call from the one person who came here specifically because they couldn't make one.</p>

<p>Smaller and honest beat bigger and ambiguous, and it wasn't close.</p>

<figure class="my-8">
  <img src="/images/herbalink/herbalist-directory.webp" alt="The HerbaLink directory — a smaller catalogue, because nothing unverified is listed at all" class="w-full rounded-xs" width="2880" height="1800" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A deliberately smaller catalogue. Nothing unverified is listed at all, so there's no badge left for anyone to interpret.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Cost, Stated Plainly</h2>

<p>This choice has a real price and I am not going to pretend otherwise. A gated directory grows slowly, because every listing is work. Mine is currently empty of practitioners. The product is built and verified sign-ups haven't happened yet.</p>

<p>That's the trade, and I'll own it. A badge system would have given me a full-looking directory much faster, and it would have been full of people I couldn't vouch for. In a category where being wrong lands on someone's health, I would rather have the empty version.</p>

<p>The research, what I cut, and where it actually stands are in the <a href="/project/herbalink" class="text-primary underline underline-offset-2 hover:text-primary/80">HerbaLink case study</a>.</p>
`
  },
  {
    id: "19",
    title: "You Don't Replace Excel by Being Better Than Excel",
    excerpt: "A bank was running multi-million-dollar loan deals in spreadsheets. The software that replaces that has to lose to Excel on flexibility and win on the thing Excel can't do at all.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "5 min read",
    coverImage: "/images/investor-loan-app/hero.webp",
    coverCaption: "The platform that finally replaced the spreadsheet — by losing to it on flexibility and winning on the record.",
    tags: ["Enterprise UX", "Fintech UX", "Product Design"],
    slug: "you-dont-replace-excel-by-being-better",
    content: `
<p>A bank was running its loan operations in Excel. Deals worth millions of dollars. No audit trail, no validation, no way to tell who changed what or when.</p>

<p>Your first reaction is that this is madness. The better question is why it survived, because it survived against every enterprise system that bank already owned.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Excel Wins on the Thing People Feel</h2>

<p>A spreadsheet does exactly what you tell it, immediately, with no ceremony. Add a column. Paste a block. Restructure the whole thing on a phone call. Nothing asks you to file a change request.</p>

<p>Enterprise software loses that fight on purpose, since structure is the point, but it usually loses it without offering enough in return. So people export to Excel, do the actual work there, and paste the result back. The system becomes a filing cabinet for decisions made somewhere else.</p>

<figure class="my-8">
  <img src="/images/investor-loan-app/user-journey.webp" alt="The loan journey mapped end to end, from intake to close" class="w-full rounded-xs" width="2250" height="1360" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The loan journey end to end, from intake to close. Mapped first, so I could see what the spreadsheet was actually holding together.</figcaption>
</figure>

<figure class="my-8">
  <img src="/images/investor-loan-app/before-after.webp" alt="The old spreadsheet next to the platform that finally stopped pretending to be one" class="w-full rounded-xs" width="768" height="512" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The spreadsheet next to the platform that replaced it. The win was becoming the system of record.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Win on What Excel Cannot Do at All</h2>

<p>You won't out-flexible a spreadsheet. What a spreadsheet genuinely can't do is tell you who changed the rate at 4pm on Thursday, or stop someone typing a number that can't be true, or show the same deal to two people without one of them holding a stale copy.</p>

<p>Those aren't features you sell on a slide. They are the things that turn a spreadsheet into a liability the moment a deal goes wrong, and in lending, deals go wrong.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Keep the Workflow, Change the Substrate</h2>

<p>The mistake I've watched teams make is treating migration as an opportunity to fix how people work. It's not. The people doing the work built that process against real constraints, and most of it's load-bearing.</p>

<p>Match the shape of what they do now, then add the things only real software can give them. Ask them to change one thing at a time, and let the audit trail be the argument.</p>

<p>All of that has to survive the mapping onto actual screens.</p>
`
  },
  {
    id: "20",
    title: "Beginner or Pro Is a False Choice, and Both Sides Pay for It",
    excerpt: "Easy apps hide complexity and charge for it. Pro apps expose everything and assume confidence you may not have. The split is a business decision dressed up as a design one.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "4 min read",
    coverImage: "/images/crypto/hero.webp",
    coverCaption: "One account in two modes, on a phone and a desktop. The split the industry sells as segmentation.",
    tags: ["Fintech UX", "Product Design", "Design Systems"],
    slug: "beginner-or-pro-is-a-false-choice",
    content: `
<p>Every trading product picks a side. The easy ones hide the machinery: big buttons, few numbers, a reassuring tone. The pro ones expose all of it: order books, depth charts, slippage settings.</p>

<p>The industry treats this as a segmentation strategy. It's closer to a tax, and both segments pay it.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">What Each Side Actually Pays</h2>

<p><strong>Beginners pay in spread.</strong> The simplicity is real, and it's funded by a worse price than the one on the pro venue. The interface that protects you from complexity is also the interface that stops you seeing what you were charged.</p>

<p><strong>Pros pay in friction.</strong> Every confirmation step, every are-you-sure, every hand-holding tooltip was designed for someone else and can't be turned off. They are paying, in time and clicks, for a safety net built to somebody else's size.</p>

<p>Neither group is being served well. Each is subsidising the other's assumptions.</p>

<figure class="my-8">
  <img src="/images/crypto/site-map.webp" alt="Site map — one platform serving both audiences without forking the product" class="w-full rounded-xs" width="2100" height="1500" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">One platform serving both audiences without forking the product. The mode is a setting you flip.</figcaption>
</figure>

<figure class="my-8">
  <img src="/images/crypto/competitive.webp" alt="Competitor teardown — easy apps hide the spread, pro apps assume confidence you may not have" class="w-full rounded-xs" width="752" height="664" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The teardown: easy apps hide the spread, pro apps assume confidence you may not have. Both charge for the same decision.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Progressive Disclosure Is Not a Compromise</h2>

<p>The reason products fork into two apps is that "serving both" gets read as "average the two", which produces something nobody wants. That's a failure of execution. The idea survives it.</p>

<p>The version that works is a single surface with one honest default and everything else one deliberate step away. The beginner never has to see the depth chart. The pro never has to click through a wizard to reach it. Nothing is hidden. It's layered.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">The Question to Ask</h2>

<p>When someone tells you a product has to pick an audience, ask what specifically breaks if it does not. Often the honest answer is "the pricing model" rather than "the interface".</p>

<p>Worth knowing, because it means the constraint is commercial and can be argued with, instead of being a law of design that cannot.</p>

<p>The flows and the system that came out of it started from exactly that question.</p>
`
  },
  {
    id: "21",
    title: "A To-Do App Doesn't Prove Anything",
    excerpt: "Most “I built this with AI” portfolios pick something safe. Safe projects hide the only question worth answering: can you ship something that has to feel right?",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "4 min read",
    coverImage: "/images/firelion-cubmode-sunset.webp",
    coverCaption: "Cub Mode in Fire Lion. A game fails visibly, which is exactly why it's worth building to prove something.",
    tags: ["AI", "Solo Building", "Game Design"],
    slug: "a-to-do-app-doesnt-prove-anything",
    content: `
<p>Search for portfolios built with AI and you get a wall of the same three projects. A calculator. A to-do app. A weather dashboard. Clean, competent, forgettable.</p>

<p>They are all safe in the same way: nothing about them has to <em>feel</em> like anything. A to-do app saves the item or it doesn't, and that is the whole test. There's no version of it that works but feels wrong.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Game Feel Cannot Be Prompted</h2>

<p>So I built an arcade game. You spell words mid-flight to cast spells, which means timing, responsiveness and difficulty curve all have to land or the whole thing is unpleasant to touch.</p>

<p>That's the whole point of picking it. You can't describe your way to good game feel. There's no prompt for "make the jump satisfying". You build it, play it, notice it's slightly wrong, and change one number. Then again. Then again.</p>

<figure class="my-8">
  <img src="/images/firelion-gameplay-lavagod.webp" alt="Fire Lion mid-flight — spelling a word to cast a spell" class="mx-auto w-full max-w-[490px] rounded-xs" width="490" height="688" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Spelling a word mid-flight to cast a spell. If this felt wrong everyone would know instantly, which is exactly why I picked it.</figcaption>
</figure>

<figure class="my-8">
  <img src="/images/firelion-lionwars-combat.webp" alt="Lion Wars — the strategic mode, isolated in its own component so refactors cannot reach it" class="mx-auto w-full max-w-[488px] rounded-xs" width="488" height="680" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Lion Wars in its own isolated component, so a refactor in one mode can't quietly break the other two.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Most of the Work Was Deleting</h2>

<p>The model was genuinely fast at producing mechanics. It would happily give me another mode, another power-up, another system. Each one worked in isolation.</p>

<p>Almost all of them made the game worse, because a game is a small number of things that combine well, and a list of features is the opposite of that. Scope discipline was most of the design work, and it's the part that no amount of generation speed helps with.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">Pick the Project That Can Fail</h2>

<p>If you want to know whether someone can ship with AI, look at whether they picked something that could have come out bad. A to-do app can't really fail. A game can fail while every individual piece works.</p>

<p>That gap, between working and being good, is where the design job now lives, and it's exactly what a safe portfolio project is built to avoid.</p>

<p>What shipped is <a href="https://firelion.me" class="text-primary underline underline-offset-2 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Fire Lion</a> — sixteen worlds drawn six at a time, a word-spelling evolution mechanic, and a second game mode inside it. Free in a browser, so it either holds up or it doesn't.</p>
`
  },
  {
    id: "22",
    title: "In Regulated Work, Design for the Gates \u2014 Not the AI",
    excerpt: "A pharma email takes two weeks and touches five teams in five tools. The AI's job is the work between the humans. The work the humans are legally required to do stays with them.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "5 min read",
    coverImage: "/images/emailai-screen1-content-planning.webp",
    coverCaption: "Content planning, step one of six. Every step names the human who owns it, and the AI works in the space between them.",
    tags: ["AI", "Enterprise UX", "Healthcare"],
    slug: "design-for-the-approval-gates",
    content: `
<p>A regulated pharma email touches a medical writer, content operations, brand, medical-legal-regulatory review, and CRM. Each of those works in a different tool. <strong>Two weeks to send one email is considered normal.</strong></p>

<p>Look at that and the AI pitch writes itself: generate the email. That's the wrong end of the problem.</p>

<h2 class="text-2xl font-bold mt-8 mb-4">The Slow Part Is Not the Writing</h2>

<p>Writing the copy was never two weeks. The two weeks is handoffs: packaging work for the next team, waiting, receiving comments in a format that doesn't match the tool you work in, and reassembling.</p>

<p>Automating the writing compresses the fastest step in the chain. You end up with a first draft in ten seconds and a two-week review, which is where you started.</p>

<figure class="my-8">
  <img src="/images/emailai-screen6-pre-mlr.webp" alt="Pre-MLR review — the packet assembled the way the reviewers expect it" class="w-full rounded-xs" width="1440" height="1192" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The packet assembled the way reviewers expect it. The AI's job ends exactly where legal accountability starts.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Gates Are Not Inefficiency</h2>

<p>It is tempting to treat regulatory review as friction to be designed away. It's not friction. It's the point. Somebody has to be accountable for what a pharmaceutical company tells a doctor, and that accountability is legally personal.</p>

<p>So the AI's job became <strong>the work between humans, and the work humans do stays with them.</strong> Assemble the packet. Pull the approved claim library. Pre-check the obvious failures before the reviewer sees it. Carry comments back without a copy-paste round trip.</p>

<p>Every one of those gives time back without moving a single decision away from the person responsible for it.</p>

<figure class="my-8">
  <img src="/images/emailai-screen3-iterate-qc.webp" alt="QC inline with editing — AI auto-pass, then Content Ops and Med Writer sign off while the writer is still in the content" class="w-full rounded-xs" width="1440" height="1547" loading="lazy" />
  <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">QC inline with editing rather than after it, so a rejection arrives while there's still context to act on.</figcaption>
</figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Where This Applies Beyond Pharma</h2>

<p>Any workflow with a sign-off has this shape. Legal, finance, clinical, safety. The instinct is to point the model at the reviewed artefact. The gain is almost always in the space around the review instead.</p>

<p>Ask which steps exist because somebody must be accountable, and leave those alone. Everything else is fair game.</p>

<p>The six-step flow I ended up with still has parts I haven't solved.</p>
`
  },
  {
    id: "13",
    title: "I Just Wanted to Send Someone a Video",
    excerpt: "Recording your screen is free. Sending it to someone is what everybody charges for, with watermarks, five-minute caps, and a sign-in wall in front of the person you sent it to.",
    author: "Hiram Barsky",
    date: "August 25, 2026",
    readTime: "5 min read",
    coverImage: "/blog/send-someone-a-video-cover.jpg",
    coverCaption: "Recording your screen is free. Sending it is the part everyone charges for.",
    tags: ["Product Design", "Shipping", "Tools"],
    slug: "i-just-wanted-to-send-someone-a-video",
    content: `
      <p>Half the messages I write would be better as thirty seconds of me talking over my screen. Not a meeting. Not a document. Just: here is the thing, here is what I mean, watch it whenever.</p>

      <p>Your computer already does this. macOS records the screen. Windows records the screen. Your phone records the screen. The recording part has been free and built in for years.</p>

      <p>The part nobody gives you is everything after you press stop.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Charge Is Never for the Recording</h2>

      <p>Try to send that clip to someone. The file is 200 MB, so email rejects it. You put it in Drive and now they need permission. You use a proper tool instead and you meet the actual business model: a watermark across your face, a cap that cuts you off at five minutes, or a sign-in wall in front of the person you sent it to, who did not ask for an account. They asked for a video.</p>

      <p>None of those limits exist because recording is expensive. Recording costs nothing. Your operating system does it for free. They exist because the recording is the hook and the sending is the product.</p>

      <p>What actually costs money is storage and bandwidth. Keeping your files. Streaming them to whoever opens the link. That is a real, boring, per-gigabyte cost, and it is the only line item that scales with how much you use something.</p>

      <figure class="my-8">
        <img src="/images/recast/launcher-modal.webp" alt="The Record button hands off to the native app or takes a file — it never opens a capture tab" class="w-full rounded-xs" width="1500" height="1041" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The Record button hands you to the native app or takes a file. There's no browser-capture fallback, on purpose.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">So I Built the Version I Wanted</h2>

      <p>I made Recast because I wanted the convenience without the tax. It records on your Mac or your Android phone, uploads while you are still talking, and hands you a link. Whoever you send it to presses play. No account, no app, no meeting.</p>

      <p>The pricing follows from that one idea: <strong>recording, sharing and downloads are identical on every plan, and nothing is watermarked.</strong> The only thing that changes is how much you can keep. Free gives you a gigabyte, which is about half an hour of video. Above that it is $9 a month for 50 GB, or $20 for 250 GB.</p>

      <p>You are not paying to remove a watermark. You are not paying to record for six minutes instead of five. You are paying for storage, because storage is the thing that costs me money.</p>

      <figure class="my-8">
        <img src="/blog/send-someone-a-video-body.jpg" alt="Recast on macOS — the player opens on the local file the moment recording stops, with the share link already there" class="w-full rounded-xs" width="1400" height="814" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Press stop and the player opens on the local file immediately, share link already there. The upload happens behind it.</figcaption>
      </figure>

      <figure class="my-8">
        <img src="/images/recast/web-library.webp" alt="The web library — the site stores and shares, and never records" class="w-full rounded-xs" width="1500" height="1048" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The other half of the boundary: the site stores and shares, and never records.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Convenience Is a Design Problem, Not a Feature List</h2>

      <p>The thing I cared most about is not on any pricing page. When you press stop, the video plays <em>immediately</em>, from the file already on your device, while the upload runs behind it. You are not watching a progress bar to find out whether the take was any good.</p>

      <p>That sounds obvious. It is not what most tools do, and I know because I got it wrong in my own app first. The Mac version quietly waited for the whole upload before opening the player. On a fast connection you would never notice. On a plane you pressed stop and stared at nothing.</p>

      <p>Offline still works now. The local file is the source of truth until the upload finishes. That is the actual convenience: the gap between finishing a thought and sending it is a few seconds, and nothing in the middle asks you for anything.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What It Is Not</h2>

      <p>It is not an editor. There is a trim, and that is deliberate. If you are cutting between takes and adding captions, you want a real editor and Recast is the wrong tool.</p>

      <p>It runs on Mac and Android today. On iPhone you add it to your Home Screen and record with the iPhone's own screen recorder, and the upload and the link work the same way, but there is no native iOS app yet.</p>

      <p>And it is one person's product. I designed it, built it, and I am the one who fixes it. That is the honest trade for the price.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Test I Would Apply to Anything</h2>

      <p>When a tool charges you, look at whether the thing you are paying for is the thing that costs the company money. If the fee is for removing an obstacle they invented, a watermark, a timer, a login for your viewer, you are paying for the obstacle.</p>

      <p>If it is for storage, bandwidth, or somebody's time, that is a real cost and a fair ask.</p>

      <p>I built Recast on the second version of that. You can <a href="https://recastvid.com" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-2 hover:text-primary/80">try it free</a> and never pay me anything, and that is fine. A gigabyte covers a lot of thirty-second explanations.</p>
    `
  },
  {
    id: "12",
    title: "The Demo Works. Shipping Is a Different Job.",
    excerpt: "A demo is the happy path with data you chose. Everything that made my products hard was in the part nobody demos: dates, permissions, empty screens, and the jobs that run while you sleep.",
    author: "Hiram Barsky",
    date: "August 10, 2026",
    readTime: "6 min read",
    coverImage: "/blog/demo-works-shipping-is-different-cover.jpg",
    coverCaption: "The distance between a thing that runs and a thing you can hand to a stranger.",
    tags: ["AI", "Shipping", "Product Design"],
    slug: "demo-works-shipping-is-different",
    content: `
      <p>Anyone can get a demo working now. You describe the thing, the model writes it, and within an hour there is a screen that does roughly what you said. That part is genuinely solved, and pretending otherwise makes you sound like you have not been paying attention.</p>

      <p>What is not solved is everything after. A demo is the happy path, run once, with data you picked because it makes the screen look right. Shipping is the same product surviving inputs you did not choose, users who are not you, and time passing. Almost everything that was hard about the products I have live was in that second category.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Model Has No Clock</h2>

      <p>Stips generates prediction markets from the news on a schedule, which means an AI is writing the close date for every market. That worked perfectly in testing. Then the first real batches came out already expired.</p>

      <p>Models do not have a clock. Asked for a date a week out, they produce something that looks like a date a week out, anchored to whenever their training data thinks "now" is. In a demo you never notice, because you write one market, look at it, and move on. On a schedule, running unattended, it quietly fills the board with markets nobody can bet on.</p>

      <p>The fix was boring, which is the point: put today's date in the prompt, and validate every generated date before it is allowed near the board. Ten minutes of work that only existed as a problem because the thing was actually running.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Testing As Yourself Hides Half the Product</h2>

      <figure class="my-8">
        <img src="/blog/demo-works-shipping-is-different-body.jpg" alt="Scaffolding around an unfinished building" loading="lazy" class="w-full rounded-lg" width="1400" height="940" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A demo is the scaffolding. Everything that makes it safe to stand on gets built after the screenshot. <span class="text-xs">Photo by <a href="https://unsplash.com/@reetoo?utm_source=barskydesign&utm_medium=referral" class="underline" target="_blank" rel="noopener noreferrer nofollow">Reto Simonet</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" class="underline" target="_blank" rel="noopener noreferrer nofollow">Unsplash</a></span></figcaption>
      </figure>

      <p>The second Stips bug cost me considerably more time, and it is the one I would warn anyone about.</p>

      <p>I did most of my testing signed out, because it is faster to just open a page. Signed out, row-level security returns nothing rather than an error. So every bug that only existed for logged-in users looked exactly like an empty state working correctly. Pages that were broken and pages that were empty were indistinguishable, and I could not tell the difference from the outside.</p>

      <p>I did not find any of it until I started testing as a real account. An actual signed-in user clicking through the actual product, with no test fixture and no mock in between. Everything I had been calling "working" for a week turned out to be a category of bug I had no way to see.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Nobody Demos an Empty Screen</h2>

      <p>Every demo has data in it. That is what makes it a demo. Which means the state most new users actually hit, nothing here yet, is the one state you have never looked at.</p>

      <p>On Stips, a market with no bets says "Be the first to trade" instead of rendering an empty chart, because a market nobody has touched is still worth reading, and it just has to say so. On <a href="/project/herbalink" class="text-primary underline underline-offset-2 hover:text-primary/80">HerbaLink</a>, the hard screens were never the search results. They were the ones where a practitioner had not filled in their profile yet, and the whole product is trust, so a half-empty profile is worse than no profile.</p>

      <p>You do not find these by designing. You find them by using the thing on a day when it has no data in it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Parts That Run While You Sleep</h2>

      <p>The thing that separates a live product from a good prototype is usually not the interface. It is the scheduled job that keeps the content fresh, the auth that has to hold up, the database rules that decide who sees what, and the error path for when an external service is down.</p>

      <p>None of that shows up in a screenshot. All of it is what makes the screenshot still be true tomorrow. When I say Stips runs end to end, that is what I mean: design, front end, database, auth, and the cron that keeps the board from going stale. Ring-Rival is the same claim in a different shape: it is a URL you can open on your phone right now, which is a much harder standard than a video of it working.</p>

      <figure class="my-8">
        <img src="/images/stips/market-detail.jpg" alt="A market page with its resolution rules on it — the part a demo never has to answer for" class="w-full rounded-xs" width="1600" height="900" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Resolution rules written on the market page. A demo never has to answer for how a thing settles. A product does.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Why This Matters More Than It Used To</h2>

      <p>When building was expensive, the demo was the hard part, and getting one working was real evidence. Now that generating is cheap, the demo proves almost nothing, <a href="/blog/taste-is-the-whole-job" class="text-primary underline underline-offset-2 hover:text-primary/80">which is why judgment became the whole job</a>. Everyone can produce the screenshot. Far fewer people have taken something all the way to the point where strangers use it and it holds.</p>

      <p>That gap is the entire difference between "I built a prototype" and <a href="/blog/what-one-person-can-ship-now" class="text-primary underline underline-offset-2 hover:text-primary/80">"I have products live that people use"</a>. It is also, conveniently, the thing that is hard to fake. You can generate a beautiful interface in an afternoon. You cannot generate the eighteen small corrections that come from a real thing being used by real people over real time.</p>

      <p>If you are evaluating someone's work, or your own, the useful question is what happens after the demo works. It is what broke after it shipped, and what they did about it.</p>
    `
  },
  {
    id: "7",
    title: "What One Person Can Actually Ship Now",
    excerpt: "I have four products live that I built by myself. The useful version of that story is the one that includes where solo stops working, which is not where people expect.",
    author: "Hiram Barsky",
    date: "August 8, 2026",
    readTime: "5 min read",
    coverImage: "/blog/what-one-person-can-ship-now-cover.jpg",
    coverCaption: "What one person can carry end to end now — and the point where that still runs out.",
    tags: ["AI", "Solo Building", "Product Design"],
    slug: "what-one-person-can-ship-now",
    content: `
      <p>I have four products live that I designed and built by myself. No engineering team, no contractor, no cofounder. That sentence would have been a lie a few years ago, and I want to be precise about what it means now, because the honest version is the one you can act on.</p>

      <p>One person can ship real software. One person still cannot ship a real company. Most of the excitement about this moment lives in the gap between those two sentences.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What Fits Inside One Head Now</h2>
      <figure class="my-8">
        <img src="/blog/what-one-person-can-ship-now-body.jpg" alt="A row of empty desk chairs — the team a solo builder does not have" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The team a solo builder doesn't have. What changed is how much of that work now fits into one person's day. <span class="text-xs">Photo by <a href="https://unsplash.com/@bruskrd?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Brusk Dede</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>

      <p>Stips is a play-money prediction market with accounts, a database enforcing row-level security, market resolution, and a scheduled job that reads the news and writes new markets without me touching it. That is not a landing page with a waitlist attached. It is a running system with state, permissions, and a job that keeps going while I sleep.</p>

      <p>Ring-Rival is a browser boxing game whose fighters are rigged from separate body, arm, and leg pieces so a punch can be tuned by hand instead of played back. <a href="/project/catchbuddy" class="text-primary underline underline-offset-2 hover:text-primary/80">CatchBuddy</a> organizes same-day pickup sports between strangers, with the safety architecture designed before the matching was. Recast is a screen recorder that ships as a Mac app, an Android app and a website, so a recording made on one becomes a link the other two can serve.</p>

      <p>Four different shapes of product. Different data models, different users, different ways of failing. All built by one person around a full workload. Not long ago each of those is a team and a quarter.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Cheap Part Was Not the Part I Expected</h2>

      <p>Typing got cheap. That is the change. It is smaller than it sounds.</p>

      <p>What stayed expensive is knowing whether what you just generated is correct. The <a href="/blog/two-bugs-ai-wrote-that-i-had-to-find" class="text-primary underline underline-offset-2 hover:text-primary/80">two worst bugs I have shipped on Stips</a> were both written by a model, both looked completely right, and both were invisible to the thing that wrote them. Close dates that were already expired, because a language model has no clock. A whole category of permission bugs I could not see because I was testing signed out, and row-level security answers an unauthorized read with an empty list rather than an error.</p>

      <p>Writing the market generator took an afternoon. Trusting it took another week, and that week was me building the checks that would tell me when it was wrong. That ratio is the real shape of solo work now. Less typing, the same amount of judgment, packed into fewer decisions that each carry more weight.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where Solo Actually Stops</h2>

      <p>Four walls, in the order I hit them.</p>

      <ul class="list-disc pl-6 mb-4">
        <li><strong>Distribution.</strong> Building got faster. Getting a stranger to open the thing costs exactly what it always did.</li>
        <li><strong>Institutional trust.</strong> Enterprises buy from organizations they can hold responsible, and a repository is not one.</li>
        <li><strong>Operations.</strong> Anything with real-world risk needs a human on a rotation, which is headcount rather than code.</li>
        <li><strong>Nobody checking your work.</strong> The missing colleague is the most expensive part of building alone.</li>
      </ul>

      <p>Distribution did not move an inch. Building got dramatically faster and getting a stranger to open the thing costs exactly what it always did. I can ship a working product over a weekend and then spend three months failing to get anyone to use it. That is a worse story and it is the true one.</p>

      <p>Institutional trust does not come in a repository. The investor loan platform I worked on replaced Excel as the system of record for multi-million-dollar deals after three previous attempts had failed. What finally made it stick was putting the audit trail next to the record, which turned compliance from the group blocking adoption into the group arguing for it. That is months of sitting with people who are not going to hand a solo builder the keys to their loan book, however good the demo looks.</p>

      <p>Operations are staffing. CatchBuddy is strangers meeting up to play sports. Verification, curated meeting spots, and a panic button are design problems, and I solved them. Answering that panic button at nine at night is a headcount problem, and there is no model for it. Anything with real-world risk eventually needs a human on a rotation.</p>

      <p>And nobody is checking your work. I found the signed-out testing blind spot myself, late, because there was no second person in the room to ask whether I had tried it logged in. The missing colleague is the most expensive part of building alone and the part nobody puts in the thread.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What Solo Is Genuinely Better At</h2>

      <p>Acting on a conviction before you can prove it. Inside a company, an unproven opinion needs a deck, a stakeholder, and a slot. Alone it needs a weekend.</p>

      <p>Ring-Rival went from twenty-two seconds to first punch down to six because I deleted the splash screen, the mode select, and the tutorial. Every one of those was a correct answer to a reasonable request, and defending their removal in a room would have taken longer than building the game. I just cut them and watched what happened.</p>

      <p>That is the loop solo is built for. Ship it, watch one real person use it, delete what they ignored, do it again. AI compressed the build step hard enough that the loop is now cheap to run, which is the best thing about the current moment.</p>

      <figure class="my-8">
        <img src="/images/recast/landing-light.webp" alt="recastvid.com — one person's product, designed, built and shipped end to end" loading="lazy" class="w-full rounded-xs" width="1500" height="831" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">One person's product, designed, built and shipped end to end, including all the parts nobody ever sees.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Honest Summary</h2>

      <p>One person can now build a product that works, holds real data, handles permissions, and does not fall over. That is new and it is not a small thing.</p>

      <p>One person still cannot manufacture demand, absorb an enterprise sales cycle, staff a support rotation, or catch their own blind spots. None of those were ever engineering problems, which is exactly why an engineering breakthrough did nothing to them.</p>

      <p>So the question is not whether you can build it alone. You probably can. The question is which of those four walls your idea reaches first, and whether your answer to that is something other than figuring it out later. Four products in, I am still working on mine.</p>
    `
  },
  {
    id: "1",
    title: "Two Bugs AI Wrote That I Had to Find Myself",
    excerpt: "Both came out of Stips, both looked perfectly correct, and neither was something the model could have caught on its own. One was about time. One was about permissions.",
    author: "Hiram Barsky",
    date: "August 5, 2026",
    readTime: "4 min read",
    coverImage: "/blog/two-bugs-ai-wrote-that-i-had-to-find-cover.jpg",
    coverCaption: "Two bugs that shipped because the model was confident and I wasn't reading closely enough.",
    tags: ["AI", "Engineering", "Debugging"],
    slug: "two-bugs-ai-wrote-that-i-had-to-find",
    content: `
      <p>I build products solo and AI writes most of the code. That works well enough that the interesting question stopped being whether the code compiles. The interesting question is which bugs survive.</p>

      <p>The two that cost me the most time on Stips, a play-money prediction market I designed and built, were both invisible to the model that wrote them. Neither was a syntax error. Neither would have been caught by a test the model could have written for itself.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Model Has No Clock</h2>
      <figure class="my-8">
        <img src="/blog/two-bugs-ai-wrote-that-i-had-to-find-body.jpg" alt="A calendar — the thing a language model doesn't have access to when it writes a close date" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The thing a language model doesn't have: today's date. It will write you a close date anyway. <span class="text-xs">Photo by <a href="https://unsplash.com/@towfiqu999999?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Towfiqu barbhuiya</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>


      <p>Stips generates markets from news on a schedule. A model reads what happened, writes a question people can take a position on, and sets a close date.</p>

      <p>The close dates came out already expired.</p>

      <p>Not off by a day. Months in the past. The market would land in the database and be dead on arrival, because a model's sense of "now" is whatever felt current in its training data. Ask it to close a market in two weeks and it does the arithmetic honestly, from a starting point that is nowhere near today.</p>

      <p>What made this expensive is that everything else about the output was right. Valid JSON. Sensible question. Clean resolution criteria. Reasoning that read like a person who had actually understood the news story. One field was garbage, and it happened to be the field that decided whether any of the rest was usable.</p>

      <p>The fix is two rules I now apply by reflex. Today's date goes into the prompt as a stated fact. The model never has to infer it. And no generated date is trusted until it has been compared against real system time. If a close date isn't in the future, the market never gets written.</p>

      <p>Time is the obvious version of this bug. It isn't the only one. Anything the model can't observe, a current price, who holds an office, whether a service still exists, what your schema looks like today, gets produced anyway, confidently, in exactly the right shape. Shape is not truth. And the model has no way to flag which of its outputs it actually knows.</p>

      <figure class="my-8">
        <img src="/images/stips/markets-board.webp" alt="The Stips board — where markets generated with no sense of today's date turned up already expired" class="w-full rounded-xs" width="1600" height="900" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The board where markets generated with no sense of today's date turned up already expired.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Row-Level Security Doesn't Throw, It Filters</h2>

      <p>Second bug, different flavor. Stips runs on Postgres with row-level security. I did most of my testing signed out, because signing in was slower and I was moving fast.</p>

      <p>Signed out, every authenticated query returned an empty list. That looks exactly like a feature nobody has put data into yet. It does not look like a permission problem, because there is no problem to see. RLS doesn't reject the read. It returns the rows you're allowed to see, and when you're allowed to see none, it returns none. Zero rows, zero errors, no stack trace.</p>

      <p>So the app rendered empty states everywhere and I read those empty states as "nothing here yet." Every policy mistake, every query missing a user id, every place a session wasn't being passed through was sitting right there in plain sight. They surfaced the moment I tested as a real signed-in user, and they surfaced all at once.</p>

      <p>Signed-out testing is a permanent blind spot on anything with row-level security. I test signed in first now. Guest is the special case.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What Review Actually Has to Look For</h2>

      <p>Reading generated code line by line for correctness is mostly wasted attention. It's usually correct. The failures live in what it assumed and had no way to verify.</p>

      <p>The questions I run on anything a model wrote:</p>

      <ul class="list-disc pl-6 mb-4">
        <li>Where does this get the current time, and is that source real?</li>
        <li>What does this return when the caller has no permission? An error, or silence?</li>
        <li>Which values here came from the world, and which came from the model's memory of the world?</li>
        <li>What happens on the second run, not the first?</li>
      </ul>

      <p>None of those are questions about code quality. They're questions about the boundary between the model and reality, which is exactly where a model is blind by construction.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Writing Got Faster. Verifying Didn't.</h2>

      <p>The assumption I see people make is that because generation got cheap, checking got cheap with it. It didn't. Writing the market generator took an afternoon. Trusting the market generator took another week, and that week was almost entirely me building the checks that would tell me when it was wrong.</p>

      <p>That ratio is the actual shape of the work now. Less typing. The same amount of judgment, concentrated into fewer decisions that matter more.</p>
    <p>Both of these came out of building <a href="https://stips.bet" class="text-primary underline underline-offset-2 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Stips</a>, which is live and open to anyone.</p>
    `
  },
  {
    id: "8",
    title: "Designing for Trust When the Product Is the Risk",
    excerpt: "Most software fails softly. Some of it fails into someone's health, money, or safety. When being wrong has consequences, trust stops being a layer and becomes the product.",
    author: "Hiram Barsky",
    date: "August 1, 2026",
    readTime: "4 min read",
    coverImage: "/blog/designing-for-trust-when-the-product-is-the-risk-cover.jpg",
    coverCaption: "When meeting a stranger is the product, trust can't be a feature you add in v2.",
    tags: ["Product Design", "Trust", "Healthcare"],
    slug: "designing-for-trust-when-the-product-is-the-risk",
    content: `
      <p>Most software fails softly. A confusing checkout costs somebody four minutes and some patience. A cluttered dashboard produces a slightly worse decision on a Tuesday. Real costs, all recoverable.</p>

      <p>Some products are not like that. If <a href="/project/herbalink" class="text-primary underline underline-offset-2 hover:text-primary/80">a booking platform for herbalists</a> puts someone in front of a practitioner who is not what they claim to be, that is a health outcome. If an app that arranges pickup games between strangers is casual about who shows up, that is somebody's physical safety. If a financial tool makes a position look certain when it isn't, that is somebody's money.</p>

      <p>In those products, trust is not a layer you apply at the end. It is the thing you are actually shipping. Everything else is delivery.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">A Credential Is a Gate, Not a Badge</h2>
      <figure class="my-8">
        <img src="/blog/designing-for-trust-when-the-product-is-the-risk-body.jpg" alt="A padlock on a gate — verification that actually blocks something, rather than a badge that decorates it" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Verification that actually blocks something, rather than a badge that decorates a listing. <span class="text-xs">Photo by <a href="https://unsplash.com/@dizzydizz?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Zaqy Al Fattah</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>

      <p>HerbaLink connects people with herbalists. The obvious design is a checkmark next to a name and an upload form somewhere in settings. I built the other version, where credentials are the gate.</p>

      <p>A badge decorates. It tells you somebody was checked once, by someone, at some point. A gate decides. Unverified practitioners do not appear in results, cannot accept bookings, and lose that ability the moment a credential lapses. None of that is visible in a screenshot. It lives in the state machine underneath (submitted, under review, approved, rejected, expired, resubmitted) and in the answer to the question nobody asks in a design review, which is what happens to a booking that already exists when the credential behind it goes stale.</p>

      <p>The harder decision was the catalog. It is smaller than it could be, deliberately. A bigger directory converts better in the first week and destroys the entire premise by the second month, because the promise was not selection. The promise was that anyone you find here has been checked. Honest and smaller beats comprehensive and padded whenever safety is the value proposition.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Safety Built Late Is Decoration</h2>

      <p>CatchBuddy matches people for same-day pickup sports, which means the core interaction is a stranger meeting a stranger somewhere physical within a few hours. The safety work came before the matching work, and the ordering mattered more than any individual feature.</p>

      <p>Build matching first and safety becomes a settings screen. It ends up as a toggle nobody finds, a report button three taps deep, and a set of guidelines in a modal that gets dismissed. Build it first and it constrains what matching is even allowed to do: who can see whom, where a first meetup is permitted to happen, what has to be true about an account before it can appear to anyone else.</p>

      <p>Same amount of code either way. Completely different product.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Trust Is Mostly What You Refuse to Hide</h2>

      <p>On Stips, my play-money prediction market, the number on a card is a probability wearing a dollar sign. Sixty-seven cents means the crowd thinks it is sixty-seven percent likely. The temptation in that kind of interface is to make the number feel authoritative when it isn't, because confident numbers look better. The design goes the other way: show what the payout would be before anyone commits, and let the price read as an estimate that can be wrong rather than a verdict.</p>

      <p>Stips also generates its markets from the news with a model, which is a trust liability sitting inside the product. <a href="/blog/two-bugs-ai-wrote-that-i-had-to-find" class="text-primary underline underline-offset-2 hover:text-primary/80">One of the first bugs I hit</a> was generated markets closing on dates already in the past, because a language model has no clock. A user who sees an expired market on a fresh board does not think the date logic is off. They think the whole thing is fake. Nothing about that failure is technically severe and it costs you the entire relationship.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Enterprise Version of the Same Problem</h2>

      <p>This is not only a consumer concern. The investor loan platform I worked on had to become the system of record for multi-million-dollar deals, replacing spreadsheets that people trusted because they had built them. Three earlier attempts had failed.</p>

      <p>What moved it was the audit trail sitting next to the record instead of in a separate log nobody opened. Compliance could see who changed what without asking anyone, so compliance stopped being the obstacle and started advocating for the tool. Visibility bought adoption. No amount of interface polish had.</p>

      <figure class="my-8">
        <img src="/images/catchbuddy-equipment-prefs.webp" alt="Equipment and preferences in CatchBuddy — the small disclosures two strangers trade before meeting" class="w-full rounded-xs" width="1888" height="1386" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The small disclosures two strangers trade before meeting. Trust gets built out of specifics.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">What This Costs You</h2>

      <p>All of it is slower and none of it demos well. A verification gate means fewer listings at launch. Showing uncertainty means your numbers look less impressive than a competitor willing to round up. Designing safety first means the first release does less.</p>

      <p>I take that trade because trust is not a score you accumulate. It is a balance you can only spend down. Every product in this category dies the same way, which is one incident that confirms what a cautious person already suspected. You are not building toward a moment when users decide to trust you. You are avoiding the moment they decide not to.</p>
    `
  },
  {
    id: "9",
    title: "Why Enterprise Tools Lose to Excel",
    excerpt: "Your real competitor is not the other vendor in the bake-off. It is a spreadsheet one person built, everyone trusts, and nobody can be forced to abandon.",
    author: "Hiram Barsky",
    date: "July 25, 2026",
    readTime: "4 min read",
    coverImage: "/blog/why-enterprise-tools-lose-to-excel-cover.jpg",
    coverCaption: "Every enterprise tool is competing with a spreadsheet somebody already knows how to use.",
    tags: ["Enterprise", "Product Design", "Adoption"],
    slug: "why-enterprise-tools-lose-to-excel",
    content: `
      <p>I spent years designing software inside banks and large enterprises. Every one of those products had the same competitor, and it was never the one named in the evaluation. It was a spreadsheet on somebody's machine, maintained by one person, trusted by everyone, and mentioned in no strategy document anywhere.</p>

      <p>Teams lose that fight constantly and then explain it as change resistance. It is not change resistance. The spreadsheet is genuinely winning on the things that decide adoption.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What the Spreadsheet Is Actually Beating You On</h2>
      <figure class="my-8">
        <img src="/blog/why-enterprise-tools-lose-to-excel-body.jpg" alt="A desk covered in paperwork — the workflow an enterprise tool is really competing against" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The thing an enterprise tool is really competing against is the habit, and the last tool was never it. <span class="text-xs">Photo by <a href="https://unsplash.com/@dkfra19?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Dimitri Karastelev</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>

      <p>It fits the work exactly, because the person doing the work built it. Not approximately. Exactly, down to the column they added last Thursday for the one deal that behaves differently from every other deal.</p>

      <p>It never says no. Enterprise software is largely a catalog of things you are not permitted to do, enforced at the worst possible moment. A spreadsheet at six in the evening the night before a deadline lets you type whatever needs to be there and sort it out afterward.</p>

      <p>It has a perfect trust record. Nobody's spreadsheet has ever silently reassigned their data, lost a row to a sync, or shown them a number they could not trace. It has never surprised them. Your tool, on its first bad day, will.</p>

      <p>Nobody has to be trained on it. The person already knows where everything is because they put it there.</p>

      <p>Read that list back. Fit, permissiveness, trust, familiarity. Nothing on it is a feature. That is why feature parity never wins the argument.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What Finally Worked</h2>

      <p>The investor loan platform I worked on had to replace Excel as the system of record for multi-million-dollar loan deals. Three previous attempts had already failed. Those attempts were not ugly and they were not technically incompetent. They lost on the four things above.</p>

      <p>What changed it was putting the audit trail next to the record. Never in a separate history view, never exported on request. Right there, so anyone could see who changed what and when without asking a person for it.</p>

      <p>That one decision moved compliance from the group slowing adoption to the group arguing for it, because the spreadsheet could not do it at all. I stopped competing on being a better place to store the data and started competing on something a spreadsheet is structurally incapable of. That is the only kind of argument that wins.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Trust Is a Separate Product Problem From Access</h2>

      <p><a href="/project/dae-search" class="text-primary underline underline-offset-2 hover:text-primary/80">DAE Search</a> was enterprise data discovery, and it taught me the version of this that applies to every internal tool. Finding the data is half the job. Trusting it is the rest.</p>

      <p>An analyst who finds a table but cannot tell where it came from, how fresh it is, or who owns it has not been helped. They will do what they have always done, which is pull it into a spreadsheet, verify it by hand, and keep that spreadsheet as the version they believe. Every internal tool that skips provenance manufactures the exact shadow copies it was built to eliminate.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Consolidation Is the Real Pitch</h2>

      <p>The operations platform I designed for small businesses did not win on any individual capability. Scheduling, invoicing, and tasks all existed elsewhere and mostly worked. What was killing people was that they lived in three places, so the same information got retyped and drifted apart.</p>

      <p>Fragmentation is the one thing a spreadsheet cannot fix, because the standard response to fragmentation is another spreadsheet. Being one place beats being better at any single thing.</p>

      <figure class="my-8">
        <img src="/images/investor-loan-app/loan-officer.webp" alt="The orderbook with the audit trail next to the record, rather than in an admin tool nobody opens" class="w-full rounded-xs" width="1920" height="1081" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The audit trail next to the record instead of in an admin tool nobody opens. That's what made compliance argue for the platform.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Design Rules I Actually Use Here</h2>

      <ul class="list-disc pl-6 mb-4">
        <li>Day one cannot be an empty screen. If the first task is manual entry of everything they already have, the spreadsheet stays open next to your tool and you have lost.</li>
        <li>Ship an escape hatch. A field for the case your model did not anticipate, and an export that works. Refusing to export does not trap anyone, it just tells them you know they want to leave.</li>
        <li>Show the whole thing. A spreadsheet puts everything on one surface. Paginated detail views feel tidier and make people feel like they cannot see their own work.</li>
        <li>Never lose an edit. One unexplained data loss undoes a year of good behavior.</li>
      </ul>

      <p>None of this is discoverable from a requirements document. You find it by sitting with the people doing the work and watching which columns they actually touch, which is the same reason a <a href="/blog/designer-who-codes-argument-is-over" class="text-primary underline underline-offset-2 hover:text-primary/80">real workflow only reveals itself once something running is in front of someone</a>.</p>

      <p>You are not competing with the last vendor. You are competing with a habit that has never once let somebody down. Beat it on something it cannot do, or leave it alone.</p>
    `
  },
  {
    id: "2",
    title: "When Generating Is Free, Taste Is the Whole Job",
    excerpt: "Producing options was never the bottleneck. Ring-Rival got good because I deleted things a model would have been happy to keep building.",
    author: "Hiram Barsky",
    date: "July 22, 2026",
    readTime: "5 min read",
    coverImage: "/blog/taste-is-the-whole-job-cover.jpg",
    coverCaption: "When generating is free, the scarce thing is knowing which output to keep.",
    tags: ["AI", "Craft", "Product Design"],
    slug: "taste-is-the-whole-job",
    content: `
      <p>Generating a screen is free now. Generating fifty is nearly free. That changed less about design than people expected, because producing options was never the expensive part.</p>

      <p>The expensive part is knowing which one is right, and being willing to throw away the other forty-nine.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Twenty-Two Seconds to Six</h2>
      <figure class="my-8">
        <img src="/blog/taste-is-the-whole-job-body.jpg" alt="Hand tools on a workshop wall — the craft is choosing which one to reach for" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">When every tool is within reach, the craft is knowing which one to pick up. <span class="text-xs">Photo by <a href="https://unsplash.com/@vatsaltyagi?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Vatsal Tyagi</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>


      <p>Ring-Rival is a browser boxing game I designed and built. The first version had a splash screen, a mode select, a fighter select, and a tutorial. Twenty-two seconds from tapping the link to throwing your first punch.</p>

      <p>It's six seconds now. I got there by deleting. The menus went. The tutorial went. You land on the page, you're already in a fight, and you learn the controls by hitting someone with them.</p>

      <p>No model would have proposed that, and I don't blame it. Every screen I cut was a correct answer to a reasonable request. Mode select is standard. Onboarding is standard. What made them wrong was specific to this one product: it's a browser game somebody opens from a link with maybe fifteen seconds of curiosity attached. Every screen before the punch spends that budget on something that isn't the punch.</p>

      <p>Taste is knowing which good practice doesn't apply here.</p>

      <figure class="my-8">
        <img src="/images/ringrival-knockdown.webp" alt="A knockdown in Ring-Rival — the moment that stopped being a countdown you sit and watch" class="w-full rounded-xs" width="1920" height="1336" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A knockdown that stopped being a countdown you sit and watch. No model told me the old one was wrong. It just felt wrong.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Bug Nobody Would Have Reported</h2>

      <p>Around forty percent of Ring-Rival sessions had no sound. Browsers block audio until the user does something, and the game was trying to start its AudioContext on load. It's under two percent now, because audio initialization waits for the first tap.</p>

      <p>The fix is a known thing. Any model will tell you about the autoplay policy if you ask. The part that was mine was noticing.</p>

      <p>Nothing errored. The game ran. Players weren't going to file a bug report about a silent boxing game. They were going to leave, and I'd have read that as the game not being fun. I found it because I have a habit of opening my own products on devices I haven't used before and paying attention to the first five seconds. That's not a skill anybody teaches. It's a habit, and habits are most of what taste is.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Feel Is Hand-Tuned or It's Nothing</h2>

      <p>The fighters in Ring-Rival are rigged from separate pieces, body and arms and legs, so a punch can be tuned rather than played back. That was a deliberate choice, and it cost more up front than dropping in a canned animation would have.</p>

      <p>It's worth it because a punch lands or it doesn't, and the difference is in milliseconds you can only find by feel. How long the frame hangs on contact. How far the camera moves. How quickly control comes back. There's no correct value to look up. You change it, you throw a hundred punches, you change it again.</p>

      <p>A model has no body. It doesn't know what satisfying feels like in your hand, and it can't tell you when you've overshot. That entire category of work is untouched.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Fifty Options Is Worse Than Five</h2>

      <p>There's a version of using AI where you generate variations until something feels right. It doesn't work, and it took me a while to admit that.</p>

      <p>Past a handful of options, you stop evaluating and start comparing. Comparing is a different mental operation. You end up picking the one that stands out against the others instead of the one that's correct for the product, and the two are frequently not the same thing. The forty-ninth variation always looks fresher than the third, because you've been staring at the third longer.</p>

      <p>What works better is deciding what the screen has to do before generating anything, then producing three attempts at that and judging each one against the requirement rather than against the other two. Slower to set up. Much faster to finish, because you're not relitigating the decision every time a new option appears.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Taste Isn't Aesthetics</h2>

      <p>People hear taste and think visual polish. It isn't that, or at least that's the smallest part of it. Taste is a set of held opinions about what matters in a specific product, applied consistently, including when applying them costs you work you already did.</p>

      <p>It shows up as deletion more than creation. It shows up as noticing something is wrong before anyone complains. It shows up as being able to say why the obvious solution is wrong here without falling back on a rule you read somewhere.</p>

      <p>That's the part that didn't get automated, and it's the part that's hardest to fake, because it only develops one way.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">How You Actually Get It</h2>

      <p>Ship something. Watch a real person use it. Cut what they ignored. Repeat until your instinct about what to cut starts being right before you test it.</p>

      <p>There's no faster path. AI compressed the build step so hard that this loop is now cheap to run, which is genuinely the best thing about the current moment. You can be wrong on Tuesday and fixed by Wednesday. What you can't do is skip being wrong.</p>
    <p>The deletions this is drawn from are in <a href="https://ringrival.today" class="text-primary underline underline-offset-2 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Ring Rival</a>. What is left after them is the whole game.</p>
    `
  },
  {
    id: "10",
    title: "Scope Discipline When Building Is Cheap",
    excerpt: "Engineering cost used to do your prioritization for you. It stopped. Deciding what not to ship is now the only constraint holding a product together.",
    author: "Hiram Barsky",
    date: "July 18, 2026",
    readTime: "4 min read",
    coverImage: "/blog/scope-discipline-when-building-is-cheap-cover.jpg",
    coverCaption: "Building got cheap. Deciding what not to build is now the expensive half.",
    tags: ["Product Design", "AI", "Craft"],
    slug: "scope-discipline-when-building-is-cheap",
    content: `
      <p>For most of my career, cost did the deciding. A feature was three weeks of somebody's time, so it had to be argued for, and the argument killed most of the bad ideas before anyone typed anything. Nobody had to be especially disciplined. The roadmap was rationed by scarcity.</p>

      <p>That rationing is gone. The feature is an afternoon now, sometimes an hour. Sure, why not has become a viable answer to almost any request, and it is quietly wrecking products.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Bill You Still Get</h2>
      <figure class="my-8">
        <img src="/blog/scope-discipline-when-building-is-cheap-body.jpg" alt="A handwritten list on a notebook — deciding what stays and what gets crossed off" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The list matters less than the crossings-out. Deciding what doesn't get built is the expensive part now. <span class="text-xs">Photo by <a href="https://unsplash.com/@glenncarstenspeters?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Glenn Carstens-Peters</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>

      <p>Build time was never the real price of a feature. It was the part you could see.</p>

      <p>The real price is surface area. Every feature is another state to hold in your head, another thing to explain, another place for a bug to live, another decision handed to somebody who came here to do one specific thing. It is a permanent obligation to keep working while everything around it changes. None of that got cheaper. Generation collapsed the one cost that was visible and left every invisible cost exactly where it was.</p>

      <p>So the ratio inverted. It used to be expensive to build and easy to keep a product coherent, because you could not afford enough features to make it incoherent. Now it is cheap to build and expensive to stay coherent.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Deletion List Should Be Longer</h2>

      <p>On Fire Lion, the game I shipped solo, the list of things I cut ended up longer than the list of things I kept. That is not a confession. That is the correct ratio, and I would be suspicious of any product where it goes the other way now.</p>

      <p>Ring-Rival is the sharper example because I can put a number on it. Time from tapping the link to throwing your first punch was twenty-two seconds. It is six now. I did not optimize anything. I deleted the splash screen, the mode select, the fighter select, and the tutorial.</p>

      <p>Every one of those was a correct answer to a reasonable request. Mode select is standard. Onboarding is standard. What made them wrong was this specific product: a browser game somebody opens from a link with about fifteen seconds of curiosity attached. Every screen before the punch spends that budget on something that is not the punch.</p>

      <p>No model was ever going to propose that, and I do not hold it against them. Nothing in the request said the interesting thing about this product is how fast you get hit.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Reasonable Is the Trap</h2>

      <p>Ask a model for a settings page and you get a good settings page. Ask for notification preferences, an onboarding flow, an empty state with a call to action, and each one comes back competent and defensible. Every single addition is reasonable in isolation.</p>

      <p>Products do not die of one unreasonable feature. They die of forty reasonable ones, each of which had a fine justification, arriving faster than anyone can evaluate whether the thing still has a shape. When the cost of a wrong yes was three weeks, you noticed. At an hour, you do not.</p>

      <p>This is the same problem as generating fifty design variations and picking the one that stands out rather than the one that is right. It is <a href="/blog/taste-is-the-whole-job" class="text-primary underline underline-offset-2 hover:text-primary/80">why taste turned into the whole job</a> the moment production stopped being the bottleneck.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What I Do Instead</h2>

      <p>I set a budget that is not measured in time, because time no longer constrains anything. Screens before the core action. Decisions asked of the user in the first minute. Items in the main navigation. Those are the numbers I hold fixed. New thing goes in, old thing comes out.</p>

      <p>And I ask two questions before anything gets built. What does this take away? Attention, speed, clarity, the ability to explain the product in a sentence. And is this worth being in the first five seconds, because everything visible on arrival is competing for the same fixed budget of patience.</p>

      <p>If a feature only survives on the grounds that it was easy to build, that is not a reason. That is the absence of one.</p>

      <figure class="my-8">
        <img src="/images/firelion-spelling-combo.webp" alt="Fire Lion mid-combo — what survived after the daily missions, streaks and upgrade screens were cut" class="mx-auto w-full max-w-[500px] rounded-xs" width="500" height="692" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">What was left after the daily missions, streaks and upgrade screens came out. The game got better every time I cut one.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Deleting After You Ship Got Easier</h2>

      <p>The one genuine gift here is that sunk cost mostly evaporated. I used to fight to keep things that had consumed a month of team time, because removing them felt like admitting waste and someone had to sit through that conversation.</p>

      <p>A feature that cost an afternoon is not hard to let go of. It cost an afternoon. And if I turn out to be wrong about cutting it, rebuilding it costs another afternoon.</p>

      <p>That is the actual superpower in the current moment, and it is not the speed of building. It is that being wrong stopped being expensive, which means you can afford to be much more aggressive about what you refuse to keep.</p>
    `
  },
  {
    id: "11",
    title: "How to Interview a Designer Now",
    excerpt: "Every portfolio is polished and every candidate has a shipped demo. What I would ask to find out whether there is judgment behind the artifacts.",
    author: "Hiram Barsky",
    date: "July 11, 2026",
    readTime: "4 min read",
    coverImage: "/blog/how-to-interview-a-designer-now-cover.jpg",
    coverCaption: "Portfolios stopped separating people. What you ask in the room has to do that work now.",
    tags: ["Hiring", "Career", "AI"],
    slug: "how-to-interview-a-designer-now",
    content: `
      <p>The signals hiring managers relied on for a decade stopped carrying information. Polished case study, working prototype, tidy design system, a portfolio that looks like it came out of a studio. All of that is now available to anyone with a weekend and a subscription.</p>

      <p>I am not going to argue about whether that is good. It happened. The question is what you ask instead, and most interview loops have not caught up.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Stop Grading the Artifact</h2>
      <figure class="my-8">
        <img src="/blog/how-to-interview-a-designer-now-body.jpg" alt="Two people working through a problem at a whiteboard" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The part of an interview worth keeping: watching someone reason in front of you, instead of reviewing what they shipped. <span class="text-xs">Photo by <a href="https://unsplash.com/@kaleidico?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Kaleidico</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>

      <p>A portfolio used to be evidence of two things at once: this person can produce work at this level, and this person cared enough to finish. Both inferences were reliable for a long time and <a href="/blog/everyones-portfolio-looks-good-now" class="text-primary underline underline-offset-2 hover:text-primary/80">neither one survived polish becoming free</a>. A demo has the same problem. <a href="/blog/shipping-got-cheap-hiring-got-harder" class="text-primary underline underline-offset-2 hover:text-primary/80">A working prototype used to prove somebody had the skill to build it</a>, and now it proves they had a weekend.</p>

      <p>None of that makes the portfolio useless. It makes it a starting point for questions rather than an answer to them. Look at the work, then spend the whole conversation on what is not in it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ask What They Deleted</h2>

      <p>This is my first question and it separates people faster than anything else I have tried. What did you remove from this, and who was unhappy about it?</p>

      <p>Adding is easy to justify and easy to generate. Deletion requires an opinion about what the product is for and the willingness to defend it against someone who wanted the thing you cut. Nobody deletes by accident, so every deletion has a reason attached and the reason is where the judgment lives.</p>

      <p>The answer I want sounds like: we cut the tutorial because the product is opened from a link and the first ten seconds are all the attention we get. The answer that tells me to keep digging is a list of everything they built.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ask Where the Number Came From</h2>

      <p>Every portfolio now has percentages in it. Most of them cannot survive one follow-up question, which makes the follow-up question extremely efficient.</p>

      <p>I can say that audio failed in about forty percent of Ring-Rival sessions and is under two percent now. If you ask how I know, there is an answer: browsers block audio until the user interacts, the game was starting its audio context on load, and moving that behind the first tap fixed it. Nothing errored the entire time, which is why nobody would have reported it.</p>

      <p>Ask how it was measured, what it was before, and how they found out it was a problem at all. A real number has a story about detection attached to it. An invented one has a story about success.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ask About States, Not Screens</h2>

      <p>Screens are what got cheap. States are where products actually break.</p>

      <p>On <a href="/project/herbalink" class="text-primary underline underline-offset-2 hover:text-primary/80">HerbaLink</a>, practitioner verification looks like a checkmark and an upload form until you build it, at which point it is submitted, under review, approved, rejected, expired, and resubmitted, plus the question of what happens to an existing booking when the credential behind it lapses. That question has a right answer and it is not a visual one.</p>

      <p>So take any feature in their portfolio and ask for every state it can be in, and what the user sees in each. Designers who have shipped will enumerate them without hesitating. Designers who have only drawn will produce the happy path and then start improvising.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Give Them a Real Problem and Let Them Use AI</h2>

      <p>Banning AI in the exercise measures a skill the job no longer contains. Do the opposite. Hand over an actual unresolved problem from your backlog, give them thirty minutes, tell them to use whatever tools they want, and ask for no deliverable at all.</p>

      <p>Then watch two things. What they ask before they start producing anything, because the questions reveal how they frame a problem and questions cannot be generated for you. And what they overrode, because the interesting part of working with a model is the moment you look at a competent, reasonable output and decide it is wrong for this specific product.</p>

      <p>Somebody who accepts the first plausible answer will do that on your product too, every day, at speed.</p>

      <figure class="my-8">
        <img src="/images/investor-loan-app/my-deals-list-view.jpg" alt="My Deals — the screen loan officers recognised as their own job, which is the answer an interview should surface" class="w-full rounded-xs" width="1440" height="716" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The screen loan officers recognised as their own job. Getting there is what an interview should be trying to surface.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The One Thing I Would Not Skip</h2>

      <p>Ask what they would fight for. Not what they believe about design in general. What in this specific piece of work they would defend if a senior person told them to change it, and what happened the last time that occurred.</p>

      <p>Conviction is the trait that survived. Producing options is free, defensible-looking work is free, and the scarce thing is somebody who can tell you why the reasonable answer is wrong here without falling back on a rule they read somewhere. That has never been visible in a portfolio, and now it is the only thing worth interviewing for.</p>
    `
  },
  {
    id: "3",
    title: "The Designer Who Codes Argument Is Over",
    excerpt: "Not because everyone won the debate, but because the gap between a design and a running product collapsed. Here's what that changes in practice.",
    author: "Hiram Barsky",
    date: "July 9, 2026",
    readTime: "4 min read",
    coverImage: "/blog/designer-who-codes-argument-is-over-cover.jpg",
    coverCaption: "The argument didn't get won. The gap it was about closed.",
    tags: ["Career", "AI", "Product Design"],
    slug: "designer-who-codes-argument-is-over",
    content: `
      <p>The debate ended without a winner. It ended because the distance between a design and a running product got short enough that arguing about who should cross it stopped making sense.</p>

      <p>I design and build my own products. Ring-Rival, Stips, HerbaLink, CatchBuddy are all live, all built solo. I'm not an engineer and I'm not pretending to be one. What I am is the person who doesn't hand anything off.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What This Doesn't Mean</h2>
      <figure class="my-8">
        <img src="/blog/designer-who-codes-argument-is-over-body.jpg" alt="Hands on a keyboard — the gap between designing a thing and shipping it" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The gap between designing a thing and shipping it, which used to be somebody else's problem. <span class="text-xs">Photo by <a href="https://unsplash.com/@glenncarstenspeters?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Glenn Carstens-Peters</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>


      <p>It doesn't mean learning React so you can argue about hooks in code review. It doesn't mean you should be shipping production infrastructure at a company that has engineers to do it properly.</p>

      <p>It means you can take your own idea all the way to something a stranger can use, without a second person's calendar in the way. That's the whole claim.</p>

      <figure class="my-8">
        <img src="/images/recast/mac-app.webp" alt="The Recast recorder panel, floating over a browser — designed and built by the same person" class="w-full rounded-xs" width="1050" height="790" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The recorder panel over a browser window, designed and built by the same person, which is why the seams line up.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Handoff Was Always the Expensive Part</h2>

      <p>I spent years in banks and enterprises where the gap between "designed" and "shipped" was measured in quarters. Most of that time wasn't build time. It was translation. Writing specs describing behavior that would have taken ten minutes to demonstrate. Answering questions about edge cases in a document instead of in the product. Watching a decision get quietly reinterpreted three steps downstream and finding out months later.</p>

      <p>When you build it yourself, that entire layer disappears. You aren't faster at writing code than an engineer. The gain is that there's nothing to translate.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Building Changes the Design</h2>

      <p>This is the part people underrate. Designs that look complete in Figma routinely fall apart the first time they meet a database.</p>

      <p>HerbaLink is a booking platform where herbalist credentials are the gate. On a canvas, that's a verified badge and an upload form. In code, it's a state machine: submitted, under review, approved, rejected, expired, resubmitted. What does the practitioner see in each of those states? Can they take bookings while pending? What happens to a booking that already exists when a credential lapses?</p>

      <p>Those aren't implementation details. Those are the product, and you find them by building. Every one of them changed the design.</p>

      <p>The same thing happened on the investor loan platform I worked on at a bank, where the goal was replacing Excel as the actual system of record. Three previous attempts had failed. The reason wasn't visual and it wasn't technical. It was that the real workflow only shows itself once something real is in front of the people doing it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What's Actually Worth Learning</h2>

      <p>You do not need a computer science education. You need enough to stay oriented while a model does the typing:</p>

      <ul class="list-disc pl-6 mb-4">
        <li>How data is shaped and where it lives, because most product decisions bottom out in the data model.</li>
        <li>What a state is, and how to enumerate all of them for anything you design.</li>
        <li>How to read an error message and a network request, so a broken thing is a puzzle rather than a wall.</li>
        <li>How to run and deploy a project, because a product nobody can reach isn't a product.</li>
      </ul>

      <p>That's a matter of weeks, not years, and it's enough to make AI genuinely useful to you instead of confidently unhelpful.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where This Goes Wrong</h2>

      <p>The failure mode is obvious once you've hit it. You ship fast, the product works, and six weeks later you're looking at a system you can't reason about because you never actually read half of it.</p>

      <p>I've done this. Reading every line isn't the fix. That gives back the speed you just gained. The fix is knowing which parts you have to understand cold: anything touching money, anything touching permissions, anything that runs on a schedule without a human watching. Those I read carefully and often rewrite. The rest can stay a black box until it breaks.</p>

      <p>The other failure mode is thinking that because you can build it, you should be the one building it. On a team with engineers, the value of this skill isn't that you take their work. It's that you can prototype the argument instead of writing a document about it, and hand over something real when it's time.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Part That's Uncomfortable</h2>

      <p>Some design work is going away. Redlines, spec documents, the long tail of handoff artifacts: those existed to move intent across a gap that's closing. If your value was being excellent at producing them, that's worth confronting directly rather than waiting to be told.</p>

      <p>What replaces it is more interesting work and more responsibility for the result. When you own it end to end, you can't say the engineers ruined it. It shipped the way you built it.</p>

      <p>That's a better trade than it sounds like. It's also not optional much longer.</p>
    <p>What that looks like end to end is <a href="https://recastvid.com" target="_blank" rel="noopener noreferrer" class="text-primary underline underline-offset-2 hover:text-primary/80">Recast</a> — designed, built and shipped by one person.</p>
    `
  },
  {
    id: "4",
    title: "Shipping Got Cheap. Hiring Got Harder.",
    excerpt: "A working demo used to be evidence. Now anyone can produce one in a weekend, and the design job market is still figuring out what to screen for instead.",
    author: "Hiram Barsky",
    date: "June 26, 2026",
    readTime: "4 min read",
    coverImage: "/blog/shipping-got-cheap-hiring-got-harder-cover.jpg",
    coverCaption: "More people shipping polished work, and fewer signals left to tell them apart.",
    tags: ["Career", "Hiring", "AI"],
    slug: "shipping-got-cheap-hiring-got-harder",
    content: `
      <p>A working prototype used to mean something. It meant somebody had the skill to build it and cared enough to finish it. Both of those inferences were reliable for a long time. Neither is reliable now.</p>

      <p>That's the actual disruption in design hiring. Not that AI took the jobs. That the signals hiring managers used to sort candidates stopped carrying information.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Demo Is No Longer the Proof</h2>
      <figure class="my-8">
        <img src="/blog/shipping-got-cheap-hiring-got-harder-body.jpg" alt="A stack of applications on a desk" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">More applicants, all of them shipping polished work. The screen that used to filter people stopped filtering. <span class="text-xs">Photo by <a href="https://unsplash.com/@resumegenius?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Resume Genius</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>


      <p>I can build a polished, functional product in a weekend. So can a designer two years into their career. The artifact looks roughly the same either way, and it looks good, which is the problem. A good-looking artifact no longer separates anybody from anybody.</p>

      <p>What still separates people is what happened after the demo. Did anyone use it. What broke. What got cut and on what basis. Whether the person can explain a decision they made that turned out to be wrong.</p>

      <p>Those questions survive because you can only answer them by having lived through it.</p>

      <figure class="my-8">
        <img src="/images/herbalink/herbalist-directory.webp" alt="A product that works with nobody on it — the kind of outcome a portfolio usually hides" class="w-full rounded-xs" width="2880" height="1800" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A product that works with nobody on it. That's the kind of outcome a portfolio usually leaves out.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">The Junior Pipeline Has a Real Problem</h2>

      <p>The tasks juniors used to learn on are the tasks AI does best. Building out the rest of the screens once the pattern is set. Producing variations. Cleaning up a component library. Writing the first draft of anything.</p>

      <p>That work was never valuable in itself. It was valuable because doing it a hundred times is how judgment got built. Remove the reps and you have people who can direct a model competently and have no accumulated sense of when the model is wrong.</p>

      <p>I don't have a clean answer for this and I'm suspicious of people who claim they do. What I'd tell someone starting now: build and ship your own things, publicly, on your own time. Not portfolio exercises. Real products with real users, even three of them. That's the only reliable way left to get reps that count.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What I'd Screen For</h2>

      <p>If I were hiring designers today, I'd spend the whole interview on one project they actually shipped, and I'd push on:</p>

      <ul class="list-disc pl-6 mb-4">
        <li>What they removed, and what argument they had to win to remove it.</li>
        <li>A moment they were wrong, how they found out, and what they changed.</li>
        <li>Something they had to build or tune by hand because generating it produced something subtly bad.</li>
        <li>What they'd do differently with another month, stated specifically.</li>
      </ul>

      <p>Anyone can narrate a process. Almost nobody can narrate a reversal they made under pressure unless it happened to them.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Take-Home Test Is Dead</h2>

      <p>Any exercise a candidate completes alone, unobserved, over a weekend now tells you nothing. It never told you much. It tells you nothing at all today, and it still costs the candidate a weekend, which is the worst possible trade.</p>

      <p>The replacement isn't a harder exercise. It's a conversation about work that already exists. Open the product they built. Use it in front of them. Ask why the second screen looks the way it does. Ask what they tried first. Someone who did the work answers instantly and in detail, because they lived through the alternatives. Someone who didn't runs out of specifics in about ninety seconds.</p>

      <p>Portfolio presentations have the same problem for the same reason. A narrated deck is rehearsed. A product being poked at live isn't.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Roles Are Consolidating</h2>

      <p>The clean separation between designer, front-end engineer, and product manager is dissolving in small teams, and small teams are doing more than they used to. I've watched job descriptions quietly absorb responsibilities that used to belong to three people.</p>

      <p>That's harder on candidates and better for the work. Products get worse every time intent crosses a boundary. Fewer boundaries, fewer translation losses.</p>

      <p>It also means the safest position isn't specialization anymore. It's being the person who can carry something from idea to live and be accountable for how it turned out.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">If You're Looking Right Now</h2>

      <p>Stop optimizing the artifact. It's already at parity with everyone else's. Put a live URL on your site, be specific about what you cut and why, and go into every conversation able to defend one number you moved and one call you got wrong.</p>

      <p>The market is harder. It's not closed. It's just stopped rewarding the things it used to reward automatically.</p>
    <p>For a worked example, including one that did not find its audience, see <a href="/project/herbalink" class="text-primary underline">the HerbaLink case study</a>.</p>
    `
  },
  {
    id: "5",
    title: "Everyone's Portfolio Looks Good Now",
    excerpt: "Polish stopped being a signal the moment it became free. What's left is the stuff a model can't produce for you: constraints, deletions, and decisions you can defend.",
    author: "Hiram Barsky",
    date: "June 15, 2026",
    readTime: "4 min read",
    coverImage: "/blog/everyones-portfolio-looks-good-now-cover.jpg",
    coverCaption: "When every portfolio looks good, looking good stops being the thing being measured.",
    tags: ["Portfolio", "Career", "AI"],
    slug: "everyones-portfolio-looks-good-now",
    content: `
      <p>Portfolios used to sort themselves. The typography was right or it wasn't. The case study read well or it read like a template. You could tell a lot in ten seconds and you were usually correct.</p>

      <p>That's gone. Everything is well-typeset now. Every case study has a clean narrative arc and a confident opening line. The floor came up, which sounds like good news and mostly isn't, because a signal everyone can produce isn't a signal.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Polish Is Table Stakes, Not Evidence</h2>
      <figure class="my-8">
        <img src="/blog/everyones-portfolio-looks-good-now-body.jpg" alt="Rows of near-identical output" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">When everything is well-made, being well-made stops telling anyone anything. <span class="text-xs">Photo by <a href="https://unsplash.com/@boliviainteligente?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">BoliviaInteligente</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>


      <p>Being well-presented no longer earns you anything. It just avoids losing you something. Budget for it accordingly: get it clean, then stop, because additional polish past that point buys nothing and eats the time you should be spending on substance.</p>

      <figure class="my-8">
        <img src="/images/bz-essentials/design-system.webp" alt="A design system documented from the code it actually runs on, rather than a mood board" class="w-full rounded-xs" width="1500" height="1042" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">A design system documented from the code it actually runs on, rather than a mood board that never shipped.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Put the Live URL First</h2>

      <p>A working product someone can open is the single hardest thing to fake, and it's still rare. Ring-Rival, Stips, HerbaLink, CatchBuddy are all live. Anyone can go use them, find the rough edges, and form their own opinion.</p>

      <p>That's uncomfortable, and it should be. A case study is a story you control. A live product is a claim anybody can check. The discomfort is exactly what makes it credible.</p>

      <p>Screens of something that never shipped read as speculation now, no matter how good they look.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Write the Deletions Down</h2>

      <p>Every case study on my site says what got cut. On Ring-Rival, that was the entire pre-fight flow: splash, mode select, fighter select, tutorial. Twenty-two seconds to first punch became six.</p>

      <p>The number is useful, but it isn't the point. The point is that removing four screens was a decision with an argument behind it, and I can walk you through the argument. A model will happily generate all four of those screens back for me. It won't tell me to delete them.</p>

      <p>Deletions are the cheapest way to prove you have judgment, and hardly anybody writes them down.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">One Real Number, Defended</h2>

      <p>Not a dashboard of metrics. One number you can explain: how you measured it, what it was before, what you changed, and why you believe the change caused it.</p>

      <p>Ring-Rival's audio failed in around forty percent of sessions until I gated the AudioContext behind the first tap. Under two percent now. I know why it was broken, I know why the fix works, and I can tell you how I noticed, which is that nothing errored and I only caught it by opening the game on unfamiliar devices.</p>

      <p>An unglamorous number you fully understand beats an impressive one you can't source. Interviewers ask a second question, and the second question is where invented numbers die.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Cut the Process Theater</h2>

      <p>Affinity maps. Persona cards. Journey maps with emoji sentiment tracks. Every portfolio has them and they've all looked the same for a decade, which was already true before AI could generate them in bulk.</p>

      <p>They're artifacts of a process. Nobody reading your site is trying to verify that you know what a persona is. They're trying to find out whether you can reason about a specific problem under specific constraints, and a journey map doesn't answer that in either direction.</p>

      <p>If a research artifact changed what you built, show the change and skip the artifact. If it didn't change what you built, it doesn't belong on the page at all.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The Structure I Use</h2>

      <p>Every case study I write follows the same shape: the problem, what I built, the parts AI couldn't do for me, what got cut and why, and the outcome measured honestly. If a section doesn't fit one of those, it doesn't go in.</p>

      <p>The third one is the differentiator right now. Naming what you had to do by hand, the game feel, the trust rules, the state you only discovered by building it, tells a reader exactly where your judgment ends and your tooling begins. That's the thing they're actually trying to figure out.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Assume They'll Ask</h2>

      <p>Every claim on your site is now a question in an interview. If AI wrote a section you can't defend line by line, cut it. Getting caught not knowing your own case study is worse than having a shorter one.</p>

      <p>Three projects you can defend completely beats eight that look impressive from a distance. That was always true. It's just enforceable now.</p>
    <p>The decisions behind mine are documented from the code.</p>
    `
  },
  {
    id: "6",
    title: "What AI Changed About Design Work, and What It Didn't",
    excerpt: "Two years of building products solo with AI. The changes are real and specific, and so is the list of things that are exactly as hard as they always were.",
    author: "Hiram Barsky",
    date: "June 4, 2026",
    readTime: "4 min read",
    coverImage: "/blog/what-ai-changed-and-what-it-didnt-cover.jpg",
    coverCaption: "What actually moved in design work, and what stayed exactly where it was.",
    tags: ["AI", "Product Design", "Process"],
    slug: "what-ai-changed-and-what-it-didnt",
    content: `
      <p>I've been designing products for fifteen years and building them solo with AI for a while now. The changes are real. They're also narrower and more specific than either the hype or the panic would have you believe, and I want to be exact about where.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Changed: Being Wrong Got Cheap</h2>
      <figure class="my-8">
        <img src="/blog/what-ai-changed-and-what-it-didnt-body.jpg" alt="A designer sketching by hand" loading="lazy" class="w-full rounded-lg" width="1400" height="788" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">The part that didn't change: deciding what's worth making, before anything gets made. <span class="text-xs">Photo by <a href="https://unsplash.com/@medbadrc?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Med Badr  Chemmaoui</a> on <a href="https://unsplash.com/?utm_source=barskydesign&utm_medium=referral" target="_blank" rel="noopener noreferrer nofollow" class="underline">Unsplash</a></span></figcaption>
      </figure>


      <p>This is the big one and everything else follows from it. An idea used to cost weeks to test properly, which meant you argued about it instead, which meant the loudest person in the room won a lot of arguments that should have been settled by evidence.</p>

      <p>Now you build it and look. The cost of finding out you were wrong dropped enough that finding out is usually faster than debating. That changes how you should work, and how fast is the smaller part of it.</p>

      <figure class="my-8">
        <img src="/images/ringrival-sprite-sheet-2.webp" alt="Nine poses per fighter — generated fast, then hand-tuned until a punch felt like a punch" class="w-full rounded-xs" width="1100" height="1100" loading="lazy" />
        <figcaption class="mt-3 text-sm leading-relaxed text-muted-foreground">Nine poses per fighter, generated fast and then hand-tuned until a punch read as a punch. AI did the volume. The tuning was mine.</figcaption>
      </figure>

<h2 class="text-2xl font-bold mt-8 mb-4">Changed: The Deliverable Is the Product</h2>

      <p>I don't make specs for other people to implement. The design ends when the thing is live. That collapses a whole category of work (annotations, handoff documents, the meetings that exist to clarify the handoff documents) and it moves the accountability with it. Nobody else touched it, so nobody else is responsible for how it came out.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Changed: You Can Follow the Tangent</h2>

      <p>Small ideas used to die on cost. A weird interaction you wanted to try, a second version of a flow just to compare: never worth a sprint, so it never got built. Now it's an afternoon. Some of my best decisions came out of tangents I'd never have been able to justify to a team.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Didn't Change: Deciding What Not to Build</h2>

      <p>A model will build anything you ask for, immediately, without asking whether it should exist. It has no stake in the product being coherent and no memory of being annoyed by clutter.</p>

      <p>So the constraint moved. It used to be engineering capacity, which was an accidental but effective filter on bad ideas. That filter is gone. The only thing left standing between your product and a hundred features nobody wanted is your own willingness to say no, repeatedly, to work that costs almost nothing to produce.</p>

      <p>That's harder than it sounds. Deleting something that took a week feels responsible. Deleting something that took ten minutes feels like nothing, which is exactly why it accumulates.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Didn't Change: Feel</h2>

      <p>The fighters in Ring-Rival are rigged from separate body, arm, and leg pieces specifically so a punch can be tuned rather than replayed. How long contact hangs, how much the camera moves, when control returns, all hand-tuned, by throwing punches until it stops feeling wrong.</p>

      <p>No model can help with that. It has no body and no way to evaluate the result. Every product has a version of this somewhere, and it's usually the part people remember.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Didn't Change: Trust</h2>

      <p>CatchBuddy puts strangers in the same place to play a pickup game. HerbaLink puts people in front of practitioners whose credentials have to actually mean something. In both, the safety architecture is the product.</p>

      <p>A model will scaffold verification tables in seconds. It cannot decide who is allowed to post, what happens when someone gets reported, or what the system should do when trust breaks down. Those are value judgments with consequences attached to real people, and they belong to a person who can be held to them.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Didn't Change: Nobody Knows Your Product Exists</h2>

      <p>The build stopped being the hard part. Distribution didn't get one bit easier. You can now produce a genuinely good product that nobody ever sees, faster than ever before.</p>

      <p>That's the trap in the current moment, and I've walked into it. Shipping feels like progress because it used to be the scarce thing. It isn't scarce anymore.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Didn't Change: Most Products Fail on the Problem</h2>

      <p>They don't fail because the build was bad. They fail because the problem wasn't real, or was real but shaped differently than anyone assumed. AI does nothing about that. It just gets you to the point of discovering it sooner and with less money spent, which is a genuine improvement and not a solution.</p>

      <p>The work is what it always was: figure out what's actually worth building, then build only that. The second half got dramatically easier. The first half didn't move.</p>
    <p>The clearest example of the split is <a href="https://ringrival.today" class="text-primary underline underline-offset-2 hover:text-primary/80" target="_blank" rel="noopener noreferrer">Ring Rival</a> — the building was the easy half, and you can open it and judge the other one.</p>
    `
  },

  // --- Replaced 2026-11-12 -------------------------------------------------
  // Ten posts dated 2025 were rewritten in place rather than deleted. Every
  // slug below was already indexed and linked internally, so the URL, the
  // cover and the internal links survive; only the post on the other end is
  // new. Deleting them would have 404'd ten live pages to publish ten new
  // ones, which is a bad trade for the same amount of writing.
  {
    id: "4",
    title: "The take-home test stopped proving anything",
    excerpt: "Every candidate now submits work a model helped produce, which means the artefact tells you almost nothing. Here is what a design hiring process has to do instead — and what that means if you are the one applying.",
    author: "Hiram Barsky",
    date: "November 10, 2026",
    readTime: "6 min read",
    coverImage: blogFindingUxJob,
    coverCaption: "The struck line still appears in most hiring processes. It stopped carrying information the moment every candidate could produce a polished version of it in an afternoon.",
    tags: ["Career", "Job Search", "Hiring", "AI"],
    slug: "finding-first-ux-job-guide",
    content: `
      <p>The design take-home had one job: show us you can think. It worked because producing a decent artefact took real hours and real skill, so the artefact was a proxy for both. That proxy is gone. Any candidate with an afternoon and a model can submit something clean, well-structured and plausible. The output no longer separates anyone from anyone.</p>

      <p>Hiring teams mostly haven't noticed yet. They are still reading submissions the old way — scanning for polish, for structure, for the right vocabulary — and every submission has all three now. So they fall back to the things that were never meant to carry the weight: which school, which logo, who referred you.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What the artefact used to encode</h2>

      <p>When someone handed you a flow and three screens, you weren't really grading the screens. You were reading the residue of a hundred small decisions: what they chose to leave out, where they spent their time, which edge case they bothered to draw. The artefact was evidence of a process you couldn't observe directly.</p>

      <p>A generated artefact has no residue. It is the average of everything the model has seen, shaped by a prompt. It looks like the output of a process, and there was no process. That is not a moral complaint — it is a measurement problem. You are reading a signal that has been disconnected from the thing it was measuring.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">You were never grading the deliverable. You were grading the decisions it was made of, and those have stopped shipping with it.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ask about the thing that can't be generated</h2>

      <p>The part of a project a model cannot produce is the part where somebody chose. Not "what did you build" — what did you decide not to build, and what did it cost you to decide that. What did research change about your plan? What did you ship that you knew was wrong, and why was that the right call that week?</p>

      <p>Those questions have a useful property: a candidate who actually did the work answers them immediately and specifically, with the irritation of someone remembering a real argument. A candidate who didn't gets vague in a very particular way. They describe the method rather than the moment. You can hear it inside a minute, and no amount of preparation fakes it well, because the detail you need is boring and nobody invents boring detail.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">If you are the one applying</h2>

      <p>Stop optimising the artefact. It is table stakes and it is free, which means it can only lose you the round, never win it. Spend the time on being able to narrate the decisions behind it.</p>

      <p>Concretely: before you send anything, write down three choices you made and the option you rejected for each. If you can't fill that in, you haven't got a project yet — you have an output. Go back and make a real decision about it, even a small one, even now. Then when someone asks, you have something to say that nobody else in the pile can say, because it happened to you.</p>

      <p>And when you get asked a question you don't have an answer for, say so and say what you'd do to find out. Teams hiring in a market full of fluent, confident, interchangeable submissions are starving for a candidate who can distinguish between what they know and what they are guessing. That skill has never been more legible, because almost nothing else is.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The process that still works</h2>

      <p>A paid short engagement on something real. A working session where you solve a problem together and the interviewer watches you handle being wrong. A conversation about a project you genuinely did, interrogated two layers deeper than feels polite. All three are more expensive than emailing a brief and waiting. All three measure something that still exists.</p>

      <p>The take-home was never cheap, incidentally. It was just cheap for the company — it moved the cost onto the candidate, unpaid, where it stayed invisible. Now it costs everyone a week and measures nothing. That is a worse deal than the one it replaced.</p>
    `
  },

  {
    id: "5",
    title: "Your design system now has two readers, and one of them is a model",
    excerpt: "Component libraries used to be written for the developer who would open the docs. Now a model reads them too, at volume, and writes code against whatever it understood. That changes what good documentation is.",
    author: "Hiram Barsky",
    date: "November 3, 2026",
    readTime: "7 min read",
    coverImage: blogDesignSystems,
    coverCaption: "Docs used to be read by someone who could ask a follow-up question. The second reader cannot — it reads what is written, at volume, and generates code against whatever it finds.",
    tags: ["Design Systems", "AI", "Documentation", "Front End"],
    slug: "design-systems-that-get-used",
    content: `
      <p>A design system used to fail in one well-understood way: nobody opened it. The components were fine, the docs were fine, and people shipped one-off buttons anyway because finding the right one took longer than writing a new one. Adoption was a human problem, and the fixes were human — evangelise, pair, make the right thing the easy thing.</p>

      <p>That failure mode still exists. But there is a second one now, and it is quieter. A model reads your system (the token names, the prop signatures, the examples) and generates code against what it inferred. It does this constantly, in every editor on the team, and it never asks a clarifying question.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ambiguity used to be survivable</h2>

      <p>If your spacing scale has both <code>space-md</code> and <code>spacing-3</code> left over from a migration, a human notices the smell and asks someone. A model picks one, confidently, and seeds it through forty files before anyone reads a diff carefully. Inconsistency that used to be caught at the asking stage now ships at the generating stage.</p>

      <p>Same with a component that takes <code>variant="primary"</code> in one place and <code>type="primary"</code> in another. A person files that under "ugly, will fix". A model files it under "both are correct" and uses them interchangeably forever.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Every inconsistency you left in because a human would work it out is now an instruction.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Write the docs as context, not as a reference</h2>

      <p>Reference docs assume a reader who arrives with a question and leaves with an answer. Context docs assume a reader who ingests everything and has to infer the rules. Those want different things.</p>

      <p>The highest-value thing you can add is not another prop table. It is the sentence that says when <em>not</em> to use the component, and what to reach for instead. A model will happily use your modal for a confirmation that should have been inline, because nothing told it otherwise and the modal's example looked relevant. One line, "for destructive confirmations use <code>ConfirmInline</code>; this modal is for flows longer than one decision", removes a whole category of generated mistake.</p>

      <p>The second highest-value thing is deleting the deprecated stuff rather than labelling it. A deprecation notice is a social signal; it works on humans who read the surrounding paragraph. In a context window it is one sentence next to a complete working example, and the example wins.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Name things so the wrong guess is impossible</h2>

      <p>This is the unglamorous one and it pays the most. <code>rounded-sm</code> meaning eight pixels instead of the framework default of two is a small, defensible local decision — right up until something generates code based on the default and nobody notices the corners are wrong. Any name you have redefined away from what an outside reader would assume is now a trap, and the thing walking into it does not pause.</p>

      <p>You have two options and both are fine: use the conventional meaning, or use a name that has no convention to collide with. What you cannot do any more is keep a familiar name with an unfamiliar value and rely on people reading the config.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The upside nobody mentions</h2>

      <p>All of this is just the old advice with the consequences made immediate. Systems that were already unambiguous, already pruned, already explicit about the negative cases — those now get adopted at a rate the evangelism years never achieved, because the thing writing most of the code reads the docs every single time and never gets bored.</p>

      <p>That is the actual shift. For a decade the hard part of a design system was getting humans to read it. Now the hard part is being worth reading, and you find out which one you built within about a week.</p>
    `
  },

  {
    id: "6",
    title: "A case study is a record of decisions, not a record of work",
    excerpt: "Most portfolio case studies describe a process (discover, define, design, deliver) and never say what was actually at stake. Here is the structure that forces the other thing out.",
    author: "Hiram Barsky",
    date: "October 27, 2026",
    readTime: "6 min read",
    coverImage: blogCaseStudyWriting,
    coverCaption: "Strike the four process words out and the case study loses nothing. What is left underneath is the part a hiring manager was reading for.",
    tags: ["Portfolio", "Career", "Writing", "Case Studies"],
    slug: "case-study-writing",
    content: `
      <p>Here is the case study almost everyone writes. The client had a problem. I did discovery. I made personas and a journey map. I wireframed, then I designed, then I tested. Here are twelve screens. The client was happy.</p>

      <p>Everything in it is true and none of it is information. A reader finishes knowing your method and nothing about your judgement, and method is the part that is now freely available to anyone who asks for it.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The question every reader is actually asking</h2>

      <p>Whoever is reading — a hiring manager, a founder deciding whether to call you — is running one test: <em>when this person hit something genuinely unclear, what did they do?</em> That's it. Everything else is context for that question.</p>

      <p>Which means the load-bearing part of a case study is the moment two reasonable options conflicted and you had to pick. Not the research that confirmed what you expected. The research that contradicted it, and what you did about that on a Tuesday with a deadline on Friday.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">If nothing in your case study surprised you at the time, you have written a summary of a plan, not an account of a project.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">A structure that makes the specifics unavoidable</h2>

      <p><strong>What was actually at stake.</strong> Not "improve the user experience". Who was losing what, measured how, and what happened to the business if it stayed broken. If you cannot say this, you were not close enough to the project to write it up — which is worth knowing before you spend a weekend on the screens.</p>

      <p><strong>The constraint.</strong> Every real project has one that shaped everything: a legacy system, a regulator, a two-person team, a date that could not move. A case study with no constraint reads as fiction, because readers who have shipped anything know the constraint is where the design actually happened.</p>

      <p><strong>The decision.</strong> One specific fork. Both options, honestly described, including why the one you rejected was tempting. Then the call and the reasoning. This is the section nobody writes and the only one anybody remembers.</p>

      <p><strong>What it cost.</strong> What got worse because of your choice. Every real decision trades something away. Naming the trade is the single strongest credibility signal available to you, and it is free.</p>

      <p><strong>What you would do differently.</strong> Specific, not performed humility. "I'd run the research two weeks earlier" is useful. "I learned so much from this project" is not.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">On the writing itself</h2>

      <p>Write it the way you would explain it to a peer over coffee who keeps asking "wait, why?" That voice is impatient, concrete and allergic to process vocabulary, which is exactly right. Then cut every sentence that would be true of any project. "We aligned on goals" is true of every project. Delete it.</p>

      <p>And if you can generate a draft in a minute — you can, and so can everyone — notice what that means. Fluent prose has stopped being evidence of anything. The only part of your case study that is scarce is the part only you were in the room for. Spend your effort there and let the rest be plain.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The test before you publish</h2>

      <p>Read it back and ask: could a competent stranger have written this from the brief alone, without having done the project? If yes, you have written a plan. The fix is never more polish. It is one honest paragraph about something that went sideways.</p>
    `
  },

  {
    id: "7",
    title: "What I actually use AI for, hour by hour",
    excerpt: "Less a prediction about the profession, more an honest inventory: where a model genuinely saves me hours, where it quietly costs me more than it saves, and the line between the two.",
    author: "Hiram Barsky",
    date: "October 20, 2026",
    readTime: "7 min read",
    coverImage: blogAiInDesign,
    coverCaption: "The struck line is a prediction, and predictions cost nothing to make. The line underneath is an inventory, which can be wrong in ways you can check.",
    tags: ["AI", "Tooling", "Workflow", "Craft"],
    slug: "ai-enhanced-ux-designer-future",
    content: `
      <p>Most writing about AI and design is about what it means. This is about what I did last week. I design and build products end to end — research through React front end, database and deploy — so the inventory covers more surface than a pure design role would, which makes the boundary easier to see.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where it is unambiguously worth it</h2>

      <p><strong>Reading an unfamiliar codebase.</strong> This is the biggest single win and nobody talks about it. Dropping into a repo I have never seen and asking what calls what used to be a half-day of grep. It is now about twenty minutes, and I am more confident at the end than I used to be at the end of the half-day.</p>

      <p><strong>The fiftieth variation.</strong> Once a direction is chosen, producing the next twelve states of it is a volume problem, not a judgement problem. Volume problems are exactly what to hand over.</p>

      <p><strong>Boilerplate with a known shape.</strong> Types from a schema, a migration from a diff, the fourth form that works like the other three. The correct answer already exists and is tedious to type.</p>

      <p><strong>Arguing with a draft.</strong> Not writing it — arguing with it. Pasting my own reasoning in and asking what is weakest about it finds the soft spot surprisingly often, because it has no investment in my being right.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where it costs more than it saves</h2>

      <p><strong>Deciding which four of fifty screens to delete.</strong> It will give you an answer. The answer is the average of what a reasonable person would say, which is precisely not what you need, because the right cut depends on the one thing about this product that is unlike other products.</p>

      <p><strong>Anything that requires having been in the room.</strong> Why the client flinched at that word. Which stakeholder actually decides. Why the obvious flow is wrong for this business. There is no amount of context you can paste that substitutes for having been there.</p>

      <p><strong>Debugging its own code two files away.</strong> This one is a genuine trap. Generated code fails in ways that look like other code's failures, and you can lose an afternoon in a confident wrong direction. I now read generated code before running it, every time, which eats some of the speed-up and is still worth it.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">It is very good at the work you could describe precisely. The job was never mostly that work.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">The line, as best I can draw it</h2>

      <p>Hand over anything where you already know what correct looks like and the cost is typing. Keep anything where the work is deciding what correct is.</p>

      <p>That sounds tidy and it is genuinely hard to apply, because a lot of tasks disguise themselves. "Write the empty state copy" looks like typing. It is actually a decision about what the product thinks the user is doing there, and a generated version will be competent and slightly wrong in a way you won't notice until someone is confused.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What changed about the output</h2>

      <p>More options explored, faster, and the same amount of care spent deciding between them. The throughput went up. The judgement did not get cheaper, it got more concentrated — a larger share of my week is now spent on the part that was always the actual job, because the surrounding work shrank.</p>

      <p>That is a good trade and it is also more tiring, which is the part nobody warns you about. Deciding is the expensive cognitive work. Removing the breaks between decisions does not make deciding easier.</p>
    `
  },

  {
    id: "8",
    title: "Research with no budget, when the tempting shortcut is a model",
    excerpt: "You can afford real research. What you cannot afford is the convincing substitute — and in 2026 the substitute is always one prompt away.",
    author: "Hiram Barsky",
    date: "October 13, 2026",
    readTime: "6 min read",
    coverImage: blogUserResearchBudget,
    coverCaption: "The struck line is the reason usually given, and it is true about money and false about cost. The substitute is cheap to produce and expensive to be wrong about, which is the arithmetic the sentence underneath is doing.",
    tags: ["User Research", "Methods", "AI", "Process"],
    slug: "user-research-shoestring-budget",
    content: `
      <p>Research has never been cheaper to fake and it has never been much cheaper to do. That gap is the whole problem. If you have no budget, the honest version is five conversations and some uncomfortable listening. The dishonest version takes four minutes, reads better, and will agree with whatever you already planned.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Five people is genuinely enough to start</h2>

      <p>Not enough to measure anything, but you are not measuring — you are trying to find out whether the problem you have imagined is the problem anyone has. Five conversations will tell you that, and the first two usually tell you most of it.</p>

      <p>Recruiting is the part people think is expensive and it mostly isn't. The people who already email your support address. The ones who abandoned halfway through signup last week. A relevant subreddit, approached honestly as someone who wants to understand rather than someone running a study. One genuinely good contact who knows five more.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ask about last time, not about generally</h2>

      <p>The single highest-leverage habit in cheap research: never ask what someone usually does or would do. Ask about the most recent specific instance. "Walk me through the last time you had to do this." Generalities are reconstructed and flattering. Last Tuesday is remembered and full of the annoying details that are the actual finding.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">"What would you want?" produces a feature request. "What did you do last time?" produces the problem.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where a model earns its place</h2>

      <p>Synthesis. You have five transcripts and a tired brain, and finding the pattern across them is real work that a model is genuinely good at — because the raw material is real. Ask it what contradicts your summary. Ask it which quote is doing the most work and whether it's representative. That is a second reader, and second readers are expensive and useful.</p>

      <p>Also: interview prep. Drafting the guide, pressure-testing whether your questions are leading, generating the follow-ups you'd forget in the moment. Cheap and clearly positive.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where it does not</h2>

      <p>Standing in for the five people. A model asked to roleplay your user will produce something articulate, internally consistent and derived from how people in general talk about products in general. It cannot surprise you with a constraint specific to your actual users, and surprise is the entire reason to do research. If it never contradicts you, it never informed you.</p>

      <p>The tell is simple and worth remembering: real research is annoying. It arrives at a bad time with an inconvenient finding that makes your roadmap worse. Research that confirms the plan and arrives on schedule is almost always something else wearing research's clothes.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The cheapest study that works</h2>

      <p>Pick one decision you are about to make. Write down what you currently believe and what would change your mind. Talk to five people about the last time they did the relevant thing. Write up what you got wrong. The whole thing costs a week of evenings and it is the difference between building something and guessing in a nicer font.</p>
    `
  },

  {
    id: "9",
    title: "Generated layouts all have the same problem",
    excerpt: "Ask for a page and you get something clean, balanced, and completely flat — every element weighted the same. Hierarchy is the judgement that didn't come in the box.",
    author: "Hiram Barsky",
    date: "October 6, 2026",
    readTime: "6 min read",
    coverImage: blogVisualHierarchy,
    coverCaption: "Clean, balanced and consistent are what you get when every element is weighted the same. Hierarchy is the judgement about which one matters most, and it is the part that does not arrive in the generated output.",
    tags: ["Visual Design", "AI", "Interface Design", "Craft"],
    slug: "wireframes-to-wow-visual-hierarchy",
    content: `
      <p>Generate a landing page and look at what comes back. The type scale is sensible, the spacing is consistent, the colours don't fight. And every section is shouting at exactly the same volume, so your eye lands nowhere in particular and slides off.</p>

      <p>This is the consistent failure mode, and it is structural rather than a quality problem. Hierarchy is a statement about what matters most, and nothing in the request said what mattered most. So you get the average: everything slightly emphasised, which is identical to nothing emphasised.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Hierarchy is a decision about the business</h2>

      <p>Deciding the primary action on a page means deciding what this page is for, which means deciding what the product is trying to get someone to do, which is a product question wearing a visual costume. That is why it can't be inferred from "make a pricing page". The designer who knows that most visitors arrive confused about which plan they need will build a completely different page from the one who knows most arrive ready to buy the middle tier.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Three emphasised things on a page is zero emphasised things with extra steps.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">The edit that fixes most of it</h2>

      <p>Take the generated page and pick one element, exactly one, that a visitor must see. Then systematically weaken everything else. Not strengthen the one; weaken the rest. Drop the secondary button to a text link. Take the third heading down two steps. Remove the icon that was decorating rather than clarifying.</p>

      <p>This is almost always subtraction, which is why it rarely survives a generated draft: the draft is additive by construction, and every element in it looks deliberate because it is rendered as carefully as every other element.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where it gets expensive</h2>

      <p>Dashboards and data-dense screens, because the flattening is harder to see. Twelve equally-weighted metric tiles look organised. They are organised the way a filing cabinet is organised — technically correct, and no help at all to someone who needs to know whether today is going badly. The design work is deciding which two numbers get to be large, and that requires knowing what the person opening it is afraid of.</p>

      <p>Same in long forms. A generated form treats every field as equally important because the schema did. The human version knows that two of those fields cause most of the abandonment and everything else is noise around them.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Why this is good news</h2>

      <p>For years, a lot of visual design labour went into producing the competent baseline — the consistent spacing, the sane type scale, the colours that work. That is now free and it is genuinely better than what most teams were shipping.</p>

      <p>What remains is the part that was always the interesting half: knowing what this particular screen is for, and being willing to make everything else on it quieter. That has not got easier, it has just stopped being hidden underneath the production work.</p>
    `
  },

  {
    id: "10",
    title: "Shipping an AI feature before you have the data",
    excerpt: "Every model-backed feature has a cold start, and the honest ones admit it. Designing the first week, when the system knows nothing about anyone, decides whether there is a second week.",
    author: "Hiram Barsky",
    date: "September 29, 2026",
    readTime: "7 min read",
    coverImage: "/blog/built-product-without-real-data-cover.jpg",
    coverCaption: "Every model-backed feature is at its worst on day one. Designing that week is the feature.",
    tags: ["AI", "Product Design", "Cold Start", "Shipping"],
    slug: "built-product-without-real-data",
    content: `
      <p>The demo is always built on a dataset somebody curated. The product launches to a person the system has never seen, with no history, no signal and nothing to personalise against. That gap between the demo and the first real session is where most AI features quietly die.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The cold start is a design problem, not a data problem</h2>

      <p>Teams treat it as something that resolves itself once usage arrives. It doesn't, because the usage never arrives if the first session is bad. The recommendation engine with nothing to recommend from shows generic results, the user concludes the product doesn't understand them, and they leave before generating the data that would have made it work.</p>

      <p>So the first week has to be designed on purpose, as its own experience, rather than treated as a degraded version of the eventual one.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Three things that actually help</h2>

      <p><strong>Ask for less than you need and be explicit about why.</strong> A short, obviously-purposeful setup beats a long one and beats silent inference. People will give you three answers if they can see the shape of what those answers buy them. They will not fill in twelve fields on faith.</p>

      <p><strong>Make the empty state useful on its own terms.</strong> Not "no results yet" with a spinner. The best version of a cold screen is a genuinely good default — an editorially chosen starting point that would be worth looking at even if the system never learned anything. If that sounds like a lot of work for a temporary state, consider that it is the only state some users will ever see.</p>

      <p><strong>Say what it knows.</strong> "Based on the one thing you told me" is a much stronger position than silently pretending to personalise. Honesty about thin signal buys enormous patience; discovering that confident output was built on nothing buys none.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">A system that admits it is guessing gets a second chance. One that is confidently wrong does not.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Placeholder data lies to you specifically</h2>

      <p>Building against seeded data is necessary and it produces a very particular blindness. Your fixtures are tidy, evenly distributed and the right length. Real data is lumpy — one user with four hundred entries and nine hundred with two, names that break the layout, a text field somebody used as a diary.</p>

      <p>The cheap mitigation: make your seed data deliberately ugly. One record with an absurdly long title, one with every optional field empty, one with characters you did not plan for. It costs ten minutes and catches a category of bug that otherwise ships.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Ship narrow instead of waiting</h2>

      <p>The alternative to launching cold is launching later with more data, and later usually means never because the data was going to come from the launch. The way out is narrowing: pick the one case where you genuinely do have enough signal on day one, make that excellent, and say plainly that the rest is coming.</p>

      <p>A product that does one thing well with no history is credible. A product that does ten things vaguely because none of them have data yet is just a demo that got deployed.</p>
    `
  },

  {
    id: "11",
    title: "Five products nobody asked for, and what they actually taught me",
    excerpt: "I have five things live that no client commissioned — a game, a sports app, a herbalist directory, a prediction market and an arcade fighter. Here is the honest accounting of what building them was worth.",
    author: "Hiram Barsky",
    date: "September 22, 2026",
    readTime: "7 min read",
    coverImage: "/blog/building-products-nobody-asked-for-cover.jpg",
    coverCaption: "Nobody commissioned any of them, which is exactly what makes the accounting honest.",
    tags: ["Side Projects", "Product Development", "Lessons Learned", "Shipping"],
    slug: "building-products-nobody-asked-for",
    content: `
      <p>There are five products I built because I wanted to, not because anyone paid me: a canvas arcade game, a pickup-sports app, a herbalist directory, a prediction-market app and an arcade fighter. All five are live. None of them were requested by a client, a manager or a market.</p>

      <p>The standard advice about side projects is either "build in public, it compounds" or "it's a distraction, go get customers". Both are too clean. Here is the actual ledger.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What building them genuinely taught</h2>

      <p><strong>The last ten percent is ninety percent of the learning.</strong> Anyone can get a thing working on localhost. The education is in the deploy that fails for an environment reason, the auth flow that leaks data across users because you trusted the client, the mobile layout that was fine until a real device, the empty state you never drew because your test account always had data. You only meet those by finishing.</p>

      <p><strong>Shipping end to end changes what you design.</strong> When the person who chose the interaction also writes the component, the empty state nobody drew becomes impossible to ignore, because it's you who finds out it never renders. Every handoff boundary in a normal team is a place that lesson gets lost.</p>

      <p><strong>You find out what you actually believe.</strong> It is easy to hold design opinions when a stakeholder decides. It's different when there is nobody to blame and the thing is just worse than you wanted.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Building it teaches you to build. It teaches you nothing whatsoever about whether it was worth building.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">What they did not teach</h2>

      <p>Anything about demand. Every one of these started from "this would be interesting to make", which is an excellent reason to make something and a terrible reason to expect anyone to use it. I learned a great deal about building and nothing about distribution, because I never had to do the second part.</p>

      <p>That is the honest limit on the whole exercise, and it is worth saying plainly rather than retrofitting a market story onto it afterwards. The thing I got good at is shipping. Shipping is not the same skill as finding out what to ship.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Why it matters more now, not less</h2>

      <p>Building got dramatically cheaper. That ought to make side projects less valuable as a signal — anyone can generate an app — and in one sense it does. A screenshot proves nothing.</p>

      <p>But a thing that is live, that handles real input from people you did not choose, that has survived a month of your own neglect, proves something a generated repository cannot: that you took something all the way through the unglamorous part where most projects stop. That gap got wider, not narrower, when the first eighty percent became free.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">If you are going to build one</h2>

      <p>Pick something you will actually use, so you are your own first honest user. Put it somewhere real with a domain, because the deploy is the part that teaches. Then leave it alone for a month and come back, because the bugs that matter show up in neglect, not in the first week's enthusiasm.</p>

      <p>And be clear with yourself about which thing you are buying. You are buying craft and finishing, not validation. The second one still costs talking to people.</p>
    `
  },

  {
    id: "12",
    title: "The interface is rarely why they didn't convert",
    excerpt: "When everything looks professional, a redesign stops being the lever. The reasons people leave have mostly moved somewhere less flattering to look at.",
    author: "Hiram Barsky",
    date: "September 15, 2026",
    readTime: "7 min read",
    coverImage: "/blog/beautiful-interface-doesnt-convert-cover.jpg",
    coverCaption: "A redesign is the most comfortable thing to blame, which is most of why it keeps getting blamed.",
    tags: ["Conversion", "Product Design", "Trust", "UX"],
    slug: "beautiful-interface-doesnt-convert",
    content: `
      <p>A client shows you the funnel, points at the drop-off and asks for a redesign. Sometimes that's right. Increasingly it isn't, because the page already looks fine — competent type, sane spacing, a clear button — and the people leaving are not leaving because it was ugly.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Visual quality stopped being a differentiator</h2>

      <p>For a long time, looking professional was itself a signal: it took money and skill, so it correlated with being a real company. That correlation has broken. A weekend project and a funded startup now render identically, which means the visitor has stopped reading polish as evidence of anything and started looking for other signals.</p>

      <p>So the question moved. It used to be "does this look legitimate". It is now "is this specific claim true, and what happens to me if it isn't".</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The reasons people actually leave</h2>

      <p><strong>They cannot tell what it does.</strong> Not the design — the sentence. A startling number of products explain their category rather than their function, and a visitor who has to infer what happens after they sign up mostly just doesn't.</p>

      <p><strong>The price is hidden.</strong> Hiding it filters out everyone who needed to know before investing a call, which is most people, and keeps the ones who were going to buy anyway. It feels like capturing leads. It is mostly losing the undecided.</p>

      <p><strong>Nothing on the page is checkable.</strong> Claims with no name, number or artefact behind them read as noise now, because generating confident claims costs nothing. One specific, verifiable thing outperforms five polished unverifiable ones.</p>

      <p><strong>The next step is ambiguous or expensive.</strong> "Book a demo" asks for a calendar commitment from someone still deciding whether to care. The gap between "interested" and the smallest available action is where a lot of intent evaporates.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">When everything is well-designed, design stops being information. People start reading for specifics instead.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">What to do before redesigning</h2>

      <p>Read your own page as a stranger with a problem and a budget. Can you tell what it does in one sentence, what it costs within an order of magnitude, who else uses it, and what the smallest next step is? Most pages fail at least two of those, and none of the four are visual problems.</p>

      <p>Then watch five people try. Not analytics — five recordings or five sessions. Every time I have done this, the reason for abandonment was something nobody on the team had considered, and it was never the colour of the button.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">When it really is the interface</h2>

      <p>It does happen: forms that lose input on error, flows with no way back, a mobile layout that clips the action, anything requiring an account before showing value. These are mechanical failures rather than aesthetic ones, and they are worth fixing immediately — but they are also not what people mean when they ask for a redesign.</p>

      <p>The uncomfortable version of this advice is that the fix is usually in the copy, the pricing or the product rather than in the design file. That is a harder conversation and it is more often the true one.</p>
    `
  },

  {
    id: "13",
    title: "Synthetic users will agree with you",
    excerpt: "You can generate a persona, interview it, and get back fluent, plausible, well-organised answers. The one thing it will almost never do is tell you that you are wrong.",
    author: "Hiram Barsky",
    date: "September 8, 2026",
    readTime: "6 min read",
    coverImage: "/blog/research-without-users-cover.jpg",
    coverCaption: "A generated participant gives fluent, well-organised answers. Disagreement is the one thing you still have to go outside for.",
    tags: ["User Research", "AI", "Validation", "Process"],
    slug: "research-without-users",
    content: `
      <p>The pitch is good enough that I understand why teams take it. Recruiting is slow, scheduling is worse, and you can have twenty articulate interviews before lunch with no incentives to pay. The transcripts read well. They are organised, on-topic and free of the rambling that makes real interviews hard work.</p>

      <p>That last part should worry you more than it does.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">Real interviews are a mess, and the mess is the data</h2>

      <p>An actual user goes off on a tangent about a spreadsheet they maintain by hand. They contradict themselves between minute four and minute eleven. They describe a workaround so strange you make them repeat it. They mention, as an aside, the constraint that invalidates your entire plan.</p>

      <p>None of that is noise. The tangent is the finding. A generated interview has no tangents because it has no life outside the conversation — nothing to be distracted by, no weird workaround, no Tuesday.</p>

      <blockquote class="my-6 border-l-4 border-primary/40 pl-5 italic text-muted-foreground">Research you cannot fail is not research. It is a well-formatted version of your own assumptions.</blockquote>

      <h2 class="text-2xl font-bold mt-8 mb-4">Where the bias comes from</h2>

      <p>It is not that the model is trying to please you, exactly. It is that it produces the most plausible continuation of your prompt, and your prompt contains your framing. Describe your product and ask a persona what it thinks, and you have described the answer. The model has no access to the one thing you needed: a person whose circumstances you did not already imagine.</p>

      <p>This is why synthetic findings so often arrive agreeable and on schedule. Both are symptoms.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">What it is legitimately good for</h2>

      <p>Rehearsal. Run your interview guide past it and see which questions lead the witness — that works, because you are testing your instrument rather than learning about users.</p>

      <p>Coverage. Ask what kind of person your plan assumes and who that excludes. It is decent at surfacing the obvious gap you've stopped seeing, which is a prompt for real research rather than a substitute.</p>

      <p>Synthesis of real transcripts. When the raw material actually came from people, having a tireless second reader find the contradiction across five interviews is genuinely valuable.</p>

      <h2 class="text-2xl font-bold mt-8 mb-4">The test</h2>

      <p>Before you accept any finding, ask what it would have taken for this research to tell you your plan was wrong. If there is no mechanism — if no possible answer would have stopped you — then nothing was validated, regardless of how many interviews there were or how good the summary looks.</p>

      <p>Five real conversations that ruin your week are worth more than fifty that confirm it. That was true before any of this and the tooling has only made it easier to avoid.</p>
    `
  }
];

/**
 * Every post, newest first.
 *
 * Sorting happens HERE rather than at each call site because three separate
 * surfaces were publishing file order and calling it recency:
 *   - the homepage "Latest Insights" strip (`BlogPreview`), which took
 *     `slice(0, 3)` and so advertised August 7, July 18 and July 11 while the
 *     newest posts were November 10, November 3 and October 27;
 *   - the `/blog` index (`BlogLanding`), which rendered the newest post 39th
 *     down a 48-post page;
 *   - the LLM content export (`export/extractors/homepage.ts`), same
 *     `slice(0, 3)`.
 *
 * `new Date("August 7, 2026")` parses in every engine this ships to, and all 48
 * dates are in that one format; a post with an unparseable date would sort to
 * the end rather than scrambling the list, which is why the guard is a filter
 * on the comparison and not a throw.
 */
const published = (post: BlogPost): number => {
  const t = new Date(post.date).getTime();
  return Number.isNaN(t) ? -Infinity : t;
};

export const blogPosts: BlogPost[] = [...postsInFileOrder].sort(
  (a, b) => published(b) - published(a)
);

/**
 * The posts written for someone who OWNS a product, as opposed to someone who
 * does the design work.
 *
 * Why this exists (2026-11-17): the only inbound email this site produces is
 * other designers offering to improve it. That is not a conversion problem, it
 * is an audience problem — of 66 indexed URLs, 49 are blog posts, and roughly
 * two thirds of those are addressed to the design profession: portfolios,
 * take-home tests, how to interview a designer, what AI changed about design
 * work. The corpus selects its own readers, and it has been selecting peers.
 *
 * The 17 below are the ones a founder, a product owner or an ops lead would
 * recognise as their own problem — enterprise tools losing to Excel, a demo
 * that will not survive real data, an approval chain nobody designed for. They
 * were already on the site. They were just sorted by date into a list whose
 * heading read "UX Design & AI Insights", three cards down from "How to
 * Interview a Designer Now".
 *
 * Order is deliberate, not chronological: strongest buyer-recognition first.
 * `/blog` leads with this track, and `BlogPreview` on the homepage picks from
 * the top of it.
 *
 * Adding a post here is a claim that a non-designer would read it. If the title
 * only makes sense to someone with a portfolio, it belongs in the other track.
 */
export const BUILDER_SLUGS = [
  "one-person-or-a-team",
  "why-enterprise-tools-lose-to-excel",
  /* Moved here from the end of this list later the same day, 2026-12-04, once
     measuring showed the two reasons it was appended were not reasons.

     It went on the list at all because Search Console ranks it at position
     **9.4** for "ai product designer" (21 impressions), plus "ai first
     designer" (7) and "ai first design" (5) — hiring queries — and because its
     own closing section is titled "Do you actually need one?" and ends "you
     need someone who designs the AI part". On the practice track it rendered
     no `WorkWithMe` block, so that sentence was addressed to a buyer with
     nothing to click.

     It was appended rather than inserted out of caution about side effects.
     There are none: `BlogPreview` uses its own hand-picked HOMEPAGE_PICKS and
     only tops up from `builderPosts` when a pick has gone missing, so position
     inside this list reaches `/blog` and nothing else. With that known, the
     ordering question is just the list's own stated rule — strongest
     buyer-recognition first — and this is the only entry here with measured
     evidence of buyer recognition rather than an editorial read.

     Position 3, not 1: `one-person-or-a-team` holds the top and has the
     deepest measured engagement of any post on the site (344.9s). Position 3
     also fixes something `BlogPreview`'s own header complains about for the
     homepage and which applied just as much to `/blog`'s first visible row —
     "that track opens with both Excel pieces", so two of the three cards above
     the fold were about the same competitor. Now they are not.

     The grid geometry does not change — 19 cards is 6 rows of 3 and one
     trailing card either way, measured at 1440 with every card 341px and
     nothing stretched. Only which post trails does, and it is now
     `a-passing-check-is-a-claim` rather than the page Google ranks. */
  "what-is-an-ai-first-product-designer",
  "you-dont-replace-excel-by-being-better",
  "demo-works-shipping-is-different",
  "design-for-the-approval-gates",
  "beautiful-interface-doesnt-convert",
  "finding-the-data-is-half-the-job",
  "built-product-without-real-data",
  "if-you-make-people-do-math",
  "designing-for-trust-when-the-product-is-the-risk",
  "when-trust-is-the-product",
  "verification-is-a-door-not-a-sticker",
  "a-filter-nobody-opens",
  "beginner-or-pro-is-a-false-choice",
  "trust-is-a-design-material",
  "scope-discipline-when-building-is-cheap",
  "designing-ai-first-products-that-ship",
  "a-passing-check-is-a-claim",
] as const;

// Deliberately NOT in the list above, after a second read:
// `the-business-case-for-design` ("Leaders approve what they can measure. How
// to put a defensible number on design work.") is written to a designer who
// has to persuade their leadership, not to the leadership. It reads as
// buyer-adjacent because it is about money, which is exactly the kind of
// near-miss this list exists to keep out.

const builderSet: ReadonlySet<string> = new Set(BUILDER_SLUGS);

/** Buyer-facing posts, in BUILDER_SLUGS order. Silently skips a renamed slug. */
export const builderPosts: BlogPost[] = BUILDER_SLUGS
  .map(slug => blogPosts.find(post => post.slug === slug))
  .filter((post): post is BlogPost => Boolean(post));

/** Everything else — craft, career, tooling — newest first. */
/** True for the buyer-facing track. Used by the end-of-post block on /blog/:slug. */
export const isBuilderPost = (slug: string): boolean => builderSet.has(slug);

export const practicePosts: BlogPost[] = blogPosts.filter(
  post => !builderSet.has(post.slug)
);
