import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BlogBreadcrumbsProps {
  currentTitle?: string;
  currentSlug?: string;
}

/**
 * SEO-optimized breadcrumb navigation for blog pages
 * Improves site structure and provides clear navigation hierarchy
 */
export const BlogBreadcrumbs: React.FC<BlogBreadcrumbsProps> = ({ 
  currentTitle, 
  currentSlug 
}) => {
  const isOnBlogPage = !currentSlug;
  
  return (
    <nav 
      aria-label="Breadcrumb navigation" 
      className="mb-6"
    >
      <ol className="flex items-center text-sm text-gray-600 space-x-2">
        {/* Home. min-h-[44px] with -my-3 grows the tap area to the 44px house
            minimum while the negative margin cancels it again in flow, so the
            trail still draws at its original 20px height. */}
        <li className="flex items-center">
          <Link
            to="/"
            className="inline-flex items-center min-h-[44px] -my-3 hover:text-blue-600 transition-colors duration-200"
            title="Return to homepage"
          >
            <Home className="w-4 h-4 mr-1" />
            Home
          </Link>
        </li>

        <li className="flex items-center">
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </li>

        {/* Blog */}
        <li className="flex items-center">
          {isOnBlogPage ? (
            <span className="font-medium text-gray-900">Writing</span>
          ) : (
            <Link
              to="/blog"
              className="inline-flex items-center min-h-[44px] -my-3 hover:text-blue-600 transition-colors duration-200"
              title="View all blog posts"
            >
              Writing
            </Link>
          )}
        </li>

        {/* Current post, hidden below `sm`. At 375px it rendered as "When…" —
            109px of a 279px trail spent on one clipped word, sitting directly
            above an <h1> that states the whole title. The BreadcrumbList
            JSON-LD below is untouched, so search engines still read all three
            levels; this is the same visible/structured split the case studies
            already use (see CaseStudyBreadcrumbs). */}
        {currentTitle && currentSlug && (
          <>
            <li className="hidden sm:flex items-center">
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </li>
            <li className="hidden sm:flex items-center">
              <span 
                className="font-medium text-gray-900 line-clamp-1"
                title={currentTitle}
              >
                {currentTitle.length > 50 
                  ? `${currentTitle.substring(0, 50)}...` 
                  : currentTitle
                }
              </span>
            </li>
          </>
        )}
      </ol>
      
      {/* Structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://barskydesign.pro/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Writing",
                "item": "https://barskydesign.pro/blog"
              },
              ...(currentTitle && currentSlug ? [{
                "@type": "ListItem",
                "position": 3,
                "name": currentTitle,
                "item": `https://barskydesign.pro/blog/${currentSlug}`
              }] : [])
            ]
          })
        }}
      />
    </nav>
  );
};

export default BlogBreadcrumbs;