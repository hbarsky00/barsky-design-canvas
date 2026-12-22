
import React, { useMemo, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { generateStructuredData } from "@/utils/seo/structuredDataUtils";
import { getStructuredCaseStudy } from "@/data/structuredCaseStudies?list";
import { blogPosts } from "@/data/blogData?list";
import { SEO_CONSTANTS } from "@/utils/seoConstants";
import { buildSEO, SEOInput, BuiltSEO } from "@/utils/seo/seoBuilder";
import { resolveUrlAliases } from "@/utils/seo/urlNormalizer";
import { getStaticPageSEO, getProjectSEO, getBlogSEO } from "@/data/seoData";

const devLog = (...args: any[]) => {
  if (import.meta.env.DEV) console.warn(...args);
};

const UnifiedSEO: React.FC = () => {
  const location = useLocation();
  const dbSeo: null | { title?: string; description?: string; canonical_url?: string; og_image?: string; [k: string]: unknown } = null;

  // The Supabase seo_meta override is gone with the Lovable backend.

  // Generate SEO data using unified builder
  const seoData = useMemo((): BuiltSEO => {
    const rawPathname = location?.pathname || '/';
    /* Trailing slash stripped before anything reads this. React Router treats
       `/blog/` and `/blog` as the same route, so `/blog/` renders the landing
       page correctly — but this builder reads the raw pathname, and
       `'/blog/'.startsWith('/blog/')` is true, so it took the blog-POST branch
       with an empty slug and set the tab title to "Blog Post:  — Barsky
       Design" on the live blog index. Measured on barskydesign.pro/blog/ on
       2026-12-03: h1, cards and canonical were all right, only the title was
       wrong. `/project/` had the same shape. Normalising here fixes both
       branches at once rather than guarding each `startsWith`. */
    const pathname = resolveUrlAliases(rawPathname).replace(/(.)\/+$/, '$1');
    
    devLog('🔒 SEO UNIFIED BUILDER:', { pathname });
    
    // Build SEO input based on path type
    let seoInput: SEOInput;
    
    // Handle blog posts
    if (pathname.startsWith('/blog/')) {
      const slug = pathname.replace('/blog/', '').replace('/', '');
      const blogPost = blogPosts.find(post => post.slug === slug);
      
      if (blogPost) {
        const blogSeoOverride = getBlogSEO(slug) || {};
        seoInput = {
          path: pathname,
          kind: 'post',
          title: `${blogPost.title} — ${SEO_CONSTANTS.BRAND}`,
          description: blogPost.excerpt,
          image: blogPost.coverImage,
          published: new Date(blogPost.date).toISOString(),
          author: blogPost.author,
          tags: blogPost.tags,
          ...blogSeoOverride
        };
      } else {
        // Fallback for unknown blog posts
        seoInput = {
          path: pathname,
          kind: 'post',
          title: `Blog Post: ${slug} — ${SEO_CONSTANTS.BRAND}`,
          description: SEO_CONSTANTS.DEFAULT_DESCRIPTION
        };
      }
    }
    // Handle project pages
    else if (pathname.startsWith('/project/')) {
      const projectId = pathname.replace('/project/', '').replace('/', '');
      const caseStudyData = getStructuredCaseStudy(projectId);
      const projectSeoOverride = getProjectSEO(projectId);
      
      if (caseStudyData && projectSeoOverride) {
        seoInput = {
          path: pathname,
          kind: 'project',
          title: projectSeoOverride.title!,
          description: projectSeoOverride.description!,
          image: projectSeoOverride.image!
        };
      } else if (caseStudyData) {
        seoInput = {
          path: pathname,
          kind: 'project',
          title: caseStudyData.title,
          description: caseStudyData.description,
          image: caseStudyData.seoData?.image
        };
      } else {
        // Fallback for unknown projects
        seoInput = {
          path: pathname,
          kind: 'project',
          title: `Project: ${projectId} — Hiram Barsky`,
          description: SEO_CONSTANTS.DEFAULT_DESCRIPTION
        };
      }
    }
    // Handle static pages
    else {
      const staticSeo = getStaticPageSEO(pathname);
      if (staticSeo) {
        seoInput = {
          path: pathname,
          ...staticSeo
        } as SEOInput;
      } else {
        // Default fallback
        seoInput = {
          path: pathname,
          kind: 'page',
          title: SEO_CONSTANTS.SITE_NAME,
          description: SEO_CONSTANTS.DEFAULT_DESCRIPTION
        };
      }
    }
    
    // Build final SEO data using unified builder
    const baseSeo = buildSEO(seoInput);
    
    // Merge with Supabase data if available
    if (dbSeo) {
      return {
        ...baseSeo,
        title: dbSeo.title,
        description: dbSeo.description,
        canonical: dbSeo.canonical_url || baseSeo.canonical,
        image: dbSeo.og_image || baseSeo.image
      };
    }
    
    return baseSeo;
  }, [location?.pathname, dbSeo]);

  const structuredData = generateStructuredData(seoData);

  return (
    <Helmet>
      {/* Primary SEO Meta Tags */}
      <title>{seoData.title}</title>
      <meta name="description" content={seoData.description} />
      <link rel="canonical" href={seoData.canonical} />
      {/* No robots meta here — index.html already ships a richer one
          (max-image-preview:large, max-snippet:-1). Rendering a second, weaker
          "index, follow" left two robots tags in the head of every page. */}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={seoData.type} />
      {/* og:site_name is the site's NAME, which is what a social card and an
          entity extractor label the source with. It was SITE_NAME — a 57-char
          title string carrying retired positioning — making a third name for
          an entity the Organization schema already calls "Barsky Design". */}
      <meta property="og:site_name" content={seoData.siteName} />
      <meta property="og:title" content={seoData.title} />
      <meta property="og:description" content={seoData.description} />
      <meta property="og:url" content={seoData.canonical} />
      <meta property="og:image" content={seoData.image} />
      <meta property="og:image:alt" content={`${seoData.title} - Visual Preview`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={SEO_CONSTANTS.LOCALE} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SEO_CONSTANTS.TWITTER_HANDLE} />
      <meta name="twitter:creator" content={SEO_CONSTANTS.TWITTER_HANDLE} />
      <meta name="twitter:title" content={seoData.title} />
      <meta name="twitter:description" content={seoData.description} />
      <meta name="twitter:image" content={seoData.image} />
      
      {/* Additional Meta Tags */}
      <meta name="author" content={SEO_CONSTANTS.AUTHOR} />
      <meta name="language" content={SEO_CONSTANTS.LANGUAGE} />
      <meta name="theme-color" content={SEO_CONSTANTS.THEME_COLOR} />
      
      {/* Article-specific tags for blog posts and projects */}
      {seoData.type === 'article' && seoData.publishedTime && (
        <>
          <meta property="article:published_time" content={seoData.publishedTime} />
          <meta property="article:author" content={SEO_CONSTANTS.AUTHOR} />
        </>
      )}
      
      {seoData.type === 'article' && seoData.modifiedTime && (
        <meta property="article:modified_time" content={seoData.modifiedTime} />
      )}
      
      {/* Structured Data */}
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
};

export default UnifiedSEO;
