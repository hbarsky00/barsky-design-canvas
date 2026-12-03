
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

interface InternalLinkingEnhancerProps {
  currentPage: string;
  showRelatedLinks?: boolean;
  className?: string;
}

const InternalLinkingEnhancer: React.FC<InternalLinkingEnhancerProps> = ({
  currentPage,
  showRelatedLinks = false,
  className = ""
}) => {
  /* The three descriptions here were "Comprehensive design solutions for
     modern businesses", "Insights on design, technology, and business growth"
     and "Real projects with measurable results" — agency boilerplate, on the
     homepage, for the three destinations the site already describes in its own
     words elsewhere. `src/pages/NotFound.tsx` sends a reader to the same three
     and says: "How the work actually went, decisions included", "Design
     through React front end, database and launch", "Notes on shipping software
     that holds up". The 404 page was speaking better about this work than the
     homepage was.

     Taken from there rather than written fresh (2026-12-02, evening), so this
     is settled copy reused, not new claims: the same destination now reads the
     same way wherever the site points at it. "Real projects with measurable
     results" went for a second reason — the measurable-results claim is the
     shape of thing this site's flagged-facts list exists to keep off the page
     unless it is sourced.

     Titles aligned to the header and footer, which a previous run harmonised
     to one name per destination. "Latest Blog Posts" and "UX Design Services"
     were two more names for /blog and /services. */
  const relatedLinks = [
    {
      title: "Services",
      description: "Design through React front end, database and launch.",
      href: "/services",
      internal: true
    },
    {
      title: "Blog",
      description: "Notes on shipping software that holds up.",
      href: "/blog",
      internal: true
    },
    {
      title: "Case Studies",
      description: "How the work actually went, decisions included.",
      href: "#case-studies",
      internal: true
    },
    {
      // Was /blog/ai-enhanced-design-process, which 404s. It went unnoticed for as
      // long as it did because this whole section was behind a lazy gate that never
      // fired during prerender, so the link never appeared in the served HTML.
      title: "What AI Changed, and What It Didn't",
      description: "Where AI actually helps in design work, and where it doesn't",
      href: "/blog/what-ai-changed-and-what-it-didnt",
      internal: true
    }
  ];

  if (!showRelatedLinks) {
    return null;
  }

  /* No id on the <section> below: HomepageLayout already wraps this in
     <section id="internal-linking">, and two elements sharing an id is invalid
     HTML. This component has no other call site. */
  return (
    <section className={`py-8 md:py-12 relative ${className}`}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* "Explore More Resources" used the word "Resources", which appears
              nowhere else in this site's interface — grepped across src/ on
              2026-12-02; the only other occurrence is a <title> for /store.
              A section heading naming a content type the site does not have
              reads as a template that was never finished. */}
          <SectionHeader
            as="h2"
            title="Where to go next"
            className="mb-6"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedLinks.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                {link.internal ? (
                  <Link
                    to={link.href}
                    className="block p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {link.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {link.description}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 ml-4" />
                    </div>
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                          {link.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {link.description}
                        </p>
                      </div>
                      <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0 ml-4" />
                    </div>
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InternalLinkingEnhancer;
