import React, { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { ImageMaximizerProvider } from "@/context/ImageMaximizerContext";
import { HeadingHierarchyProvider } from "@/components/seo/HeadingHierarchyProvider";
import ScrollToTop from "@/components/ScrollToTop";

import SpatialNavigationWrapper from "@/components/transitions/SpatialNavigationWrapper";
import MaterialDesignLoader from "@/components/loading/MaterialDesignLoader";

// Global SEO component
import UnifiedSEO from "@/components/seo/UnifiedSEO";
import SitemapGenerator from "@/components/seo/SitemapGenerator";

// Critical page - load immediately
import Index from "@/pages/Index";

// Lazy load non-critical pages to reduce initial bundle size
const Services = React.lazy(() => import("@/pages/Services"));
const About = React.lazy(() => import("@/pages/About"));
const Contact = React.lazy(() => import("@/pages/Contact"));
const Blog = React.lazy(() => import("@/pages/Blog"));
const BlogPost = React.lazy(() => import("@/pages/BlogPost"));
const Store = React.lazy(() => import("@/pages/Store"));
const ProjectDetail = React.lazy(() => import("@/pages/ProjectDetail"));

// Service page imports - lazy loaded
const UxUiDesign = React.lazy(() => import("@/pages/services/UxUiDesign"));
const MobileAppDesign = React.lazy(() => import("@/pages/services/MobileAppDesign"));
const WebDevelopment = React.lazy(() => import("@/pages/services/WebDevelopment"));

// Structured case study imports - lazy loaded
const StructuredHerbalinkCaseStudy = React.lazy(() => import("@/pages/StructuredHerbalinkCaseStudy"));
const StructuredBusinessManagementCaseStudy = React.lazy(() => import("@/pages/StructuredBusinessManagementCaseStudy"));
// const StructuredInvestorLoanCaseStudy = React.lazy(() => import("@/pages/StructuredInvestorLoanCaseStudy")); // HIDDEN
// const StructuredCryptoCaseStudy = React.lazy(() => import("@/pages/StructuredCryptoCaseStudy")); // DRAFT
const ContentExport = React.lazy(() => import("@/pages/ContentExport"));
import ServiceLongformPage from "@/pages/ServiceLongformPage";
import NotFound from "@/pages/NotFound";


const queryClient = new QueryClient();

function AppContent() {
  return (
    <>
      <ScrollToTop />
      {/* Global Unified SEO System */}
      <UnifiedSEO />
      {/* Sitemap generator */}
      <SitemapGenerator />
      
      <SpatialNavigationWrapper isNavigating={false}>
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <MaterialDesignLoader size="lg" text="Loading page..." />
          </div>
        }>
            <Routes>
              {/* Home route */}
              <Route path="/" element={<Index />} />
              
              
              {/* Structured case studies - these override the generic ProjectDetail routing */}
              {/* crypto and dae-search are handled by the dynamic route below */}
              <Route path="/project/herbalink" element={<StructuredHerbalinkCaseStudy />} />
              <Route path="/project/business-management" element={<StructuredBusinessManagementCaseStudy />} />
              {/* <Route path="/project/investor-loan-app" element={<StructuredInvestorLoanCaseStudy />} /> HIDDEN */}
              <Route path="/project/investor-loan-app" element={<Navigate to="/" replace />} />
              <Route path="/project/wholesale-distribution" element={<Navigate to="/project/business-management" replace />} />
              
              {/* Generic project detail for other projects */}
              <Route path="/project/:projectId" element={<ProjectDetail />} />
              
              {/* Service pages */}
              <Route path="/services/ux-ui-design" element={<UxUiDesign />} />
              <Route path="/services/mobile-app-design" element={<MobileAppDesign />} />
              <Route path="/services/web-development" element={<WebDevelopment />} />
              
              {/* Other routes */}
              <Route path="/projects" element={<Navigate to="/#case-studies" replace />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceLongformPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/store" element={<Store />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              
              {/* Hidden content export route */}
              <Route path="/admin/content-export-2024" element={<ContentExport />} />
              
              {/* Catch all. Was <Navigate to="/" replace />, which silently
                  teleported anyone on a dead link to the homepage and left the
                  back button pointing at the dead URL — while Netlify was
                  already serving these with a 404 status and the title
                  "Page not found". Now the page says so. */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </SpatialNavigationWrapper>
        
        <Toaster />
      </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        {/* `prefers-reduced-motion` was honoured in eleven components via
            `useReducedMotion()` and ignored by the other 86 `initial={{ ... }}`
            animations on the site, because Framer Motion does not consult the
            setting unless it is asked to.

            Measured with Chrome emulating `prefers-reduced-motion: reduce`
            (2026-12-01 evening): on `/` and `/services` whole `<section>`s
            still mounted at `opacity: 0, translateY(20px)` and animated in,
            and the header arrived from `translateY(-97px)`. The CSS
            `@media (prefers-reduced-motion: reduce)` blocks in `index.css`
            cannot reach these — Motion writes transforms as inline style, so
            there is no transition for a shortened duration to shorten.

            `reducedMotion="user"` is the one-line form of the per-component
            check: Motion drops transform and layout animations for readers who
            asked for that, and keeps opacity, so content still fades in rather
            than snapping or — the failure mode worth naming — staying stuck at
            the `opacity: 0` it was authored to start from. The eleven explicit
            `useReducedMotion()` call sites keep working; this is the floor
            under the ones that never had it. */}
        <MotionConfig reducedMotion="user">
          <HeadingHierarchyProvider>
            <ImageMaximizerProvider>
              <AppContent />
            </ImageMaximizerProvider>
          </HeadingHierarchyProvider>
        </MotionConfig>
      </HelmetProvider>
    </QueryClientProvider>
  );
}

export default App;
