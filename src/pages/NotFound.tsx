import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

/**
 * Until now the router answered every unmatched URL with
 * `<Navigate to="/" replace />`: a visitor arriving on a dead link — a stale
 * share, an old barsky.design URL, a typo — was teleported to the homepage
 * with no word about what had happened, and the back button put them straight
 * back on the dead URL. Netlify was already serving these with a 404 status
 * and the title "Page not found", so the shell and the app disagreed.
 *
 * Four exits rather than one "go home": a reader who landed here wanted
 * something specific, and the work is the likeliest thing it was.
 */
const EXITS = [
  { to: "/#case-studies", label: "Case studies", hint: "How the work actually went, decisions included." },
  { to: "/services", label: "What I do", hint: "Design through React front end, database and launch." },
  { to: "/blog", label: "Writing", hint: "Notes on shipping software that holds up." },
  { to: "/contact", label: "Get in touch", hint: "Tell me what you're building." },
];

const NotFound: React.FC = () => (
  <div className="flex flex-col min-h-screen bg-muted/30">
    {/* The static shell already ships <title>Page not found</title>, but the
        global UnifiedSEO resolves titles from the pathname and an unmatched
        path falls through to the site default — so a dead URL rendered this
        page under the homepage's title. Measured on production before this:
        /a-stale-link-from-2024 returned 404 with
        "Hiram Barsky — Product Designer & Front-End Developer". Helmet mounts
        below UnifiedSEO, so it wins. */}
    {/* Title only. The shell already ships noindex for every path that
        reaches this page, and `inject-seo-html.ts` carries a comment about the
        last time two robots metas coexisted here. */}
    <Helmet>
      <title>Page not found — Barsky Design</title>
    </Helmet>
    <Header />
    <main
      id="main-content"
      className="flex-grow pt-[calc(var(--header-height,64px)+24px)] pb-16 px-4 md:px-6"
    >
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          That page isn't here
        </h1>
        <p className="mt-3 text-muted-foreground text-base md:text-lg">
          The link is probably out of date, or the address has a typo. Here is
          where to pick up whatever you came for:
        </p>

        {/* The exits are a labelled region, not a bare list. Two reasons, and
            the first is a measured defect: this page carried the site's only
            heading-level skip. Every other route runs h1 -> h2 -> h3(footer);
            here main held just the h1, so the footer's h3 followed the h1
            directly. It survived because `sweep-a11y.mjs` reads its routes
            from `dist/sitemap.xml` and a 404 page is, correctly, not in a
            sitemap — so the one page guaranteed to be reached by a lost
            visitor was the one page no sweep ever measured. The sweep now
            appends it explicitly.

            The heading is `sr-only` on purpose rather than visible: the
            paragraph above already introduces the list with a colon and does
            the visible labelling, so a visible heading would ship the same
            sentence twice. What was missing was the machine-readable
            structure, which is what this restores. */}
        <h2 id="notfound-exits-heading" className="sr-only">
          Where to go instead
        </h2>
        <ul
          aria-labelledby="notfound-exits-heading"
          className="mt-8 grid gap-3 sm:grid-cols-2"
        >
          {EXITS.map((exit) => (
            <li key={exit.to}>
              <Link
                to={exit.to}
                className="flex h-full flex-col justify-start gap-1 rounded-lg border border-border/60 bg-white p-5
                           transition-colors hover:border-primary/40 hover:bg-primary/5
                           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--blue-accent))]"
              >
                <span className="text-base font-semibold text-foreground">
                  {exit.label}
                </span>
                <span className="text-sm text-muted-foreground">{exit.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
    <Footer />
  </div>
);

export default NotFound;
