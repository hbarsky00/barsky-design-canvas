/* The sr-only "<X> Section" labels below name their <section> through
   aria-labelledby. Ten of them were <h2> elements, and each sat immediately
   before a VISIBLE h2 saying the same thing. Measured 2026-12-02 (evening) with
   Chrome's accessibility tree on /project/herbalink:

     h2 "Overview Section"            h2 "Overview"
     h2 "Research Section"            h2 "Gathering insights"
     h2 "Problem Section"             h2 "Problem to Solve"
     h2 "Key Insights Section"        h2 "Key insights"
     h2 "My Thought Process Section"  h2 "My Thought Process"
     h2 "Ideation Section"            h2 "Multiple iterations"
     h2 "What Didn't Work Section"    h2 "Lessons Learned"
     h2 "Outcome Section"             h2 "Outcome"
     h2 "More Work Section"           h2 "More Work"
     h2 "Contact Section"             h2 "Get in Touch"

   A screen-reader user walking the page by heading heard every section twice —
   once as an invisible label, once as the real heading — ten extra stops per
   case study, on five case studies.

   aria-labelledby references any element, so a <span> names the region exactly
   as well while staying out of the heading outline.

   user-testing and final-product were held back that day as "load-bearing" --
   their visible heading was an h3, so dropping the sr-only h2 would have
   skipped a level. That read the constraint backwards: the h3 WAS the defect.
   Both visible headings carried text-section-title over the h3 default
   text-subsection-title, so they rendered as section titles while announcing as
   subsections, and the conflicting pair resolved by stylesheet order rather
   than intent. Promoted to h2 and the labels converted to <span> on 2026-12-05,
   which is what the other eleven sections already did.

   Still <h2>, deliberately: post-launch and technical. Neither section renders
   on any of the five live case studies (no caseStudyData supplies them), so
   there is nothing to measure and nothing to gain by touching them.

   " Section" was dropped from the converted labels at the same time. The
   <section> already announces as "region", so "Overview Section, region" said
   it twice; the visible heading these now duplicate says just "Overview". */
import React, { useState, useEffect } from "react";
import { imgDims } from "@/utils/imageDims";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseStudyContactSection from "../CaseStudyContactSection";
import CaseStudyNavigation from "../CaseStudyNavigation";
import { useProjectPageDetection } from "@/hooks/useProjectPageDetection";
import { StructuredCaseStudyData, ImageAnnotation } from "@/data/structuredCaseStudies";
import CaseStudyHero from "./CaseStudyHero";
import CaseStudyBreadcrumbs from "@/components/seo/CaseStudyBreadcrumbs";
import MaximizableImage from "@/components/project/MaximizableImage";
import StructuredCaseStudySection from "./StructuredCaseStudySection";
import StructuredCaseStudyOverview, { hasOverview } from "./StructuredCaseStudyOverview";
import ProblemCallout from "../ProblemCallout";
import KeyInsightsRow from "../KeyInsightsRow";
import ResearchSectionTwoCol from "../ResearchSectionTwoCol";
import IdeationSection from "../IdeationSection";
import IterationsSection from "../IterationsSection";
import MyThoughtProcessSection from "../MyThoughtProcessSection";
import WhatDidntWorkSection from "../WhatDidntWorkSection";
import SprintZeroSection from "../SprintZeroSection";
import SingleCaseStudyPreview from "../SingleCaseStudyPreview";
import CaseStudyServiceLinks from "../CaseStudyServiceLinks";
import CaseStudyProse from "../CaseStudyProse";
import AnnotatedImage from "../AnnotatedImage";
import ProjectImageCarousel from "@/components/project/ProjectImageCarousel";
import ProjectVideo from "@/components/project/ProjectVideo";
import ClientTestimonialSection from "../ClientTestimonialSection";
import ProjectContextSection from "../ProjectContextSection";
import PostLaunchSection from "../PostLaunchSection";
import TechnicalImplementationSection from "../TechnicalImplementationSection";
import { Badge } from "@/components/ui/badge";
import HeadingHierarchy from "@/components/seo/HeadingHierarchy";


interface StructuredCaseStudyLayoutProps {
  caseStudyData: StructuredCaseStudyData;
  heroAsImage?: boolean;
}

const StructuredCaseStudyLayout: React.FC<StructuredCaseStudyLayoutProps> = ({
  caseStudyData,
  heroAsImage = false
}) => {
  const isProjectPage = useProjectPageDetection();
  
  // Helper function to get images from a specific section
  const getSectionImages = (sectionId: string) => {
    const section = caseStudyData.sections.find(s => s.id === sectionId);
    return section?.images || [];
  };
  
  // Create navigation items from sections in correct order
  const navigationItems = [
    { label: "Hero", anchor: "#hero" },
    // Gated on the same condition as the band itself. Listed unconditionally it
    // would point at an id that no longer exists on the two studies without
    // overview copy.
    ...(hasOverview(caseStudyData.id) ? [{ label: "Overview", anchor: "#overview" }] : []),
    ...(caseStudyData.researchSection ? [{ label: "Research", anchor: "#research" }] : []),
    ...(caseStudyData.problemCallout ? [{ label: "Problem", anchor: "#problem" }] : []),
    ...(caseStudyData.sprintZeroSection ? [{ label: "Sprint Zero", anchor: "#sprint-zero" }] : []),
    ...(caseStudyData.keyInsights ? [{ label: "Key Insights", anchor: "#key-insights" }] : []),
    ...(caseStudyData.myThoughtProcessSection ? [{ label: "My Thought Process", anchor: "#my-thought-process" }] : []),
    ...(caseStudyData.ideationSection ? [
      { label: "Ideation", anchor: "#ideation" }
    ] : []),
    ...(caseStudyData.whatDidntWorkSection ? [{ label: "What Didn't Work", anchor: "#what-didnt-work" }] : []),
    ...(caseStudyData.userTestingSection ? [{ label: "Validation & Testing", anchor: "#user-testing" }] : []),
    ...(caseStudyData.finalProductSection ? [{ label: "The Result", anchor: "#the-final-product" }] : []),
    ...(caseStudyData.outcomeSection ? [{ label: "Outcome & Impact", anchor: "#outcome-results" }] : []),
    ...(caseStudyData.postLaunchSection ? [{ label: "What Happened Next", anchor: "#post-launch" }] : []),
    ...(caseStudyData.technicalImplementation ? [{ label: "Technical Implementation", anchor: "#technical" }] : []),
    { label: "More Work", anchor: "#more-work" }
  ];


  return (
    <>
      {/* SEO is now handled globally by UnifiedSEO in App.tsx */}
      
      <div className={`min-h-screen bg-white ${isProjectPage ? 'projects-page' : ''}`}>
        <Header />
        
        {/* Mobile Sticky Navigation */}
        <CaseStudyNavigation 
          navigation={navigationItems}
        />
        
        <main id="main-content" className={`${isProjectPage ? "projects-wrap" : ""} pt-[calc(var(--header-height,64px)+16px)]`}>
          <div className="section-container bg-white">
          <div className="content-rail-left px-4 sm:px-6">
            <CaseStudyBreadcrumbs title={caseStudyData.title} slug={caseStudyData.id} />
          </div>
          </div>

          {/* The hero sits outside .section-container so its surface can run
              edge to edge. Every other section still goes through the
              container, which stays the single owner of page width. */}
          <CaseStudyHero
            caseStudyData={caseStudyData}
            heroAsImage={heroAsImage}
          />

          {/* Project Context Section */}
          {caseStudyData.projectContext && (
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
              <ProjectContextSection context={caseStudyData.projectContext} />
            </div>
          )}

          {/* Overview Section - Full width band.
              Gated like every other section on this page. It used to render
              unconditionally, and StructuredCaseStudyOverview returns null when
              a study has no entry — so the band still painted its py-12 and two
              live studies carried a 96px empty stripe under the hero. */}
          {hasOverview(caseStudyData.id) && (
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-slate-50">
              <section id="overview" data-section="overview" aria-labelledby="overview-heading" className="section-snap py-12 scroll-mt-[calc(var(--header-height,64px)+1rem)]">
                {/* see note at top of file */}
                <span id="overview-heading" className="sr-only">Overview</span>
                <StructuredCaseStudyOverview projectId={caseStudyData.id} />
              </section>
            </div>
          )}

          <div className="section-container bg-white">

          {/* Research Section */}
          {caseStudyData.researchSection && (
            <section id="research" data-section="research" aria-labelledby="research-heading" className="section-snap mb-12 scroll-mt-[calc(var(--header-height,64px)+1rem)]">
              <span id="research-heading" className="sr-only">Research</span>
              <ResearchSectionTwoCol researchSection={caseStudyData.researchSection} />
            </section>
          )}

          {/* Problem Callout Section - Full width band */}
          {caseStudyData.problemCallout && (
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-muted/50">
              <section id="problem" data-section="problem" aria-labelledby="problem-heading" className="section-snap py-12 md:py-16 scroll-mt-[calc(var(--header-height,64px)+1rem)]">
                <span id="problem-heading" className="sr-only">Problem</span>
                <ProblemCallout
                  eyebrow={caseStudyData.problemCallout.eyebrow}
                  statement={caseStudyData.problemCallout.statement}
                />
              </section>
            </div>
          )}

          {/* Sprint Zero Section */}
          {caseStudyData.sprintZeroSection && (
            <SprintZeroSection
              eyebrow={caseStudyData.sprintZeroSection.eyebrow}
              title={caseStudyData.sprintZeroSection.title}
              workshopKickoff={caseStudyData.sprintZeroSection.workshopKickoff}
              explorations={caseStudyData.sprintZeroSection.explorations}
              decisionPoint={caseStudyData.sprintZeroSection.decisionPoint}
              images={caseStudyData.sprintZeroSection.images}
            />
          )}

          {/* Key Insights Section */}
          {caseStudyData.keyInsights && (
            <section id="key-insights" data-section="key-insights" aria-labelledby="key-insights-heading" className="section-snap mb-12 py-8 scroll-mt-[calc(var(--header-height,64px)+1rem)]">
              <span id="key-insights-heading" className="sr-only">Key insights</span>
              <KeyInsightsRow insights={caseStudyData.keyInsights} video={caseStudyData.keyInsightsVideo} />
            </section>
          )}

          {/* My Thought Process Section */}
          {caseStudyData.myThoughtProcessSection && (
            <section 
              id="my-thought-process" 
              data-section="my-thought-process" 
              aria-labelledby="my-thought-process-heading" 
              className="section-snap scroll-mt-[calc(var(--header-height,64px)+1rem)]"
            >
              <span id="my-thought-process-heading" className="sr-only">My thought process</span>
              <MyThoughtProcessSection 
                content={caseStudyData.myThoughtProcessSection.content}
                eyebrow={caseStudyData.myThoughtProcessSection.eyebrow}
                title={caseStudyData.myThoughtProcessSection.title}
                video={caseStudyData.myThoughtProcessSection.video}
                images={caseStudyData.myThoughtProcessSection.images || []}
              />
            </section>
          )}

          {/* Ideation Section - Full width band - Now appears after My Thought Process */}
          {caseStudyData.ideationSection && (
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-muted/50">
              <section id="ideation" data-section="ideation" aria-labelledby="ideation-heading" className="section-snap py-12 md:py-16 scroll-mt-[calc(var(--header-height,64px)+1rem)]">
                <span id="ideation-heading" className="sr-only">Ideation</span>
                <IdeationSection ideationData={caseStudyData.ideationSection} />
              </section>
            </div>
          )}

          {/* Individual Iterations Sections */}
          {caseStudyData.ideationSection && (
            <IterationsSection iterations={caseStudyData.ideationSection.iterations} />
          )}

          {/* What Didn't Work Section */}
          {caseStudyData.whatDidntWorkSection && (
            <section 
              id="what-didnt-work" 
              data-section="what-didnt-work" 
              aria-labelledby="what-didnt-work-heading" 
              className="section-snap mb-12 py-8 scroll-mt-[calc(var(--header-height,64px)+1rem)]"
            >
              <span id="what-didnt-work-heading" className="sr-only">What didn't work</span>
              <WhatDidntWorkSection whatDidntWorkData={caseStudyData.whatDidntWorkSection} />
            </section>
          )}

          {/* User Testing Section - Same styling as Outcome section */}
          {caseStudyData.userTestingSection && (
            <section 
              id="user-testing" 
              data-section="user-testing" 
              aria-labelledby="user-testing-heading" 
              className="section-snap mb-12 py-8 scroll-mt-[calc(var(--header-height,64px)+1rem)]"
            >
              <span id="user-testing-heading" className="sr-only">{caseStudyData.userTestingSection.title}</span>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-12 text-center"
              >
                <div className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-eyebrow text-purple-700 header-spacing">
                  {caseStudyData.userTestingSection.eyebrow || "VALIDATION & TESTING"}
                </div>
                <HeadingHierarchy level="h2" className="text-section-title text-foreground font-display content-rail-center">
                  {caseStudyData.userTestingSection.title}
                </HeadingHierarchy>
              </motion.div>

              {/* Video if present */}
              {caseStudyData.userTestingSection.video && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="mb-8"
                >
                  <ProjectVideo
                    src={caseStudyData.userTestingSection.video.src}
                    title={caseStudyData.userTestingSection.video.title}
                    caption={caseStudyData.userTestingSection.video.caption}
                    projectId={caseStudyData.id}
                    className="rounded-lg shadow-sm"
                    hoverToPlay={true}
                    /* `showControls` was false, measured 2026-12-04 on
                       /project/dae-search — the one native-mp4 user-testing
                       video on the site (the other three studies use Loom,
                       which renders an iframe with controls=1). With
                       controls off the element reported `focusable: false`
                       and `tabIndex: 0`, so a 29-second video captioned
                       "Demonstration of the advanced search functionality"
                       had no keyboard route to play it at all — hover was
                       the only way in. Controls restore the keyboard and
                       pointer-agnostic route; hover-to-play still works on
                       top of them. */
                    showControls
                  />
                </motion.div>
              )}

              <div className="content-rail-left mb-8">
                <CaseStudyProse
                  text={caseStudyData.userTestingSection.description}
                  className="text-lg text-muted-foreground leading-relaxed max-w-measure mx-auto"
                />
              </div>

              {/* Display dynamic metrics */}
              {caseStudyData.userTestingSection.metrics && caseStudyData.userTestingSection.metrics.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {caseStudyData.userTestingSection.metrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="text-center p-6 bg-white rounded-lg shadow-sm border border-border/20"
                    >
                      <div className="text-impact-metric-lg mb-2">
                        {metric.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {metric.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Display user testing images */}
              {caseStudyData.userTestingSection.images && (
                <div className="grid gap-6 md:gap-8">
                  {caseStudyData.userTestingSection.images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="bg-white rounded-lg overflow-hidden shadow-sm"
                    >
                      <MaximizableImage
                        src={image.src}
                        alt={image.alt}
                        caption={image.caption}
                        fit="contain"
                        className="w-full h-auto object-contain image-high-quality"
                        imageList={caseStudyData.userTestingSection?.images?.map(img => img.src)}
                        currentIndex={index}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Dynamic Final Product Section */}
          {caseStudyData.finalProductSection && (
            <section 
              id="the-final-product" 
              data-section="the-final-product" 
              aria-labelledby="final-product-heading" 
              className="section-snap mb-12 py-8 scroll-mt-[calc(var(--header-height,64px)+1rem)]"
            >
              <span id="final-product-heading" className="sr-only">{caseStudyData.finalProductSection.title}</span>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-12 text-center"
              >
                <div className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-eyebrow text-green-700 header-spacing">
                  {caseStudyData.finalProductSection.eyebrow || "THE RESULT"}
                </div>
                <HeadingHierarchy level="h2" className="text-section-title text-foreground font-display content-rail-center">
                  {caseStudyData.finalProductSection.title}
                </HeadingHierarchy>
              </motion.div>

              <div className="content-rail-left mb-8">
                <CaseStudyProse
                  text={caseStudyData.finalProductSection.description}
                  className="text-lg text-muted-foreground leading-relaxed max-w-measure mx-auto"
                />
              </div>

              {/* Video and images, not one or the other. This was a ternary, so a
                  section carrying both silently dropped every image — CatchBuddy's
                  design-system sheet never rendered once, and nobody could tell
                  from the data that it was being discarded. */}
              {caseStudyData.finalProductSection.video && (
                <ProjectVideo
                  src={caseStudyData.finalProductSection.video.src}
                  title={caseStudyData.finalProductSection.video.title}
                  caption={caseStudyData.finalProductSection.video.caption}
                  className="mb-8"
                  projectId={caseStudyData.id}
                />
              )}
              {caseStudyData.finalProductSection.images && (
                caseStudyData.finalProductSection.images.length > 3 ? (
                  <ProjectImageCarousel
                    images={caseStudyData.finalProductSection.images.map(img => img.src)}
                    imageCaptions={caseStudyData.finalProductSection.images.reduce((acc, img) => {
                      if (img.caption) acc[img.src] = img.caption;
                      return acc;
                    }, {} as Record<string, string>)}
                    imageAnnotations={caseStudyData.finalProductSection.images.reduce((acc, img) => {
                      if (img.annotations) acc[img.src] = img.annotations;
                      return acc;
                    }, {} as Record<string, ImageAnnotation[]>)}
                  />
                ) : (
                  <div className="grid gap-6 md:gap-8">
                    {caseStudyData.finalProductSection.images.map((image, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="bg-white rounded-lg overflow-hidden shadow-sm"
                      >
                        {image.annotations && image.annotations.length > 0 ? (
                          <AnnotatedImage
                            src={image.src}
                            alt={image.alt}
                            annotations={image.annotations}
                            className="w-full h-auto rounded-lg"
                          />
                        ) : (
                          /* Was a bare <img> under a div that advertised
                             cursor-pointer and did nothing when clicked, so the
                             last image on a case study was the one you could not
                             open. Same component every other section uses. */
                          <MaximizableImage
                            src={image.src}
                            alt={image.alt}
                            caption={image.caption}
                            fit="contain"
                            imageList={caseStudyData.finalProductSection?.images?.map((img) => img.src)}
                            currentIndex={index}
                            className="w-full rounded-lg"
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>
                )
              )}
            </section>
          )}

          {/* Dynamic Outcome Section */}
          {caseStudyData.outcomeSection && (
            <section 
              id="outcome-results" 
              data-section="outcome-results" 
              aria-labelledby="outcome-heading" 
              className="section-snap mb-12 py-6 scroll-mt-[calc(var(--header-height,64px)+1rem)]"
            >
              <span id="outcome-heading" className="sr-only">{caseStudyData.outcomeSection.title}</span>
              
              {/* Full-width content since no images */}
              <div className="mb-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="mb-6 text-center"
              >
                  <div className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-eyebrow text-blue-700 header-spacing">
                    {caseStudyData.outcomeSection.eyebrow || "OUTCOMES & IMPACT"}
                  </div>
                  <h2 className="text-section-title text-foreground font-display">
                    {caseStudyData.outcomeSection.title}
                  </h2>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                  <CaseStudyProse
                    text={caseStudyData.outcomeSection.description}
                    className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-measure mx-auto"
                  />

                  {/* Metrics */}
                  {caseStudyData.outcomeSection.metrics && caseStudyData.outcomeSection.metrics.length > 0 && (
                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${caseStudyData.outcomeSection.metrics.length > 2 ? "lg:grid-cols-3" : ""}`}>
                      {caseStudyData.outcomeSection.metrics.map((metric, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                          className="bg-background border border-neutral-200 rounded-2xl p-5"
                        >
                          <div className="text-3xl font-semibold text-foreground mb-2">
                            {metric.value}
                          </div>
                          <div className="text-sm text-neutral-700">
                            {metric.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Post-Launch Section */}
          {caseStudyData.postLaunchSection && (
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
              <section id="post-launch" data-section="post-launch" aria-labelledby="post-launch-heading" className="section-snap scroll-mt-[calc(var(--header-height,64px)+1rem)]">
                <h2 id="post-launch-heading" className="sr-only">Post-Launch Section</h2>
                <PostLaunchSection
                  title={caseStudyData.postLaunchSection.title}
                  description={caseStudyData.postLaunchSection.description}
                  eyebrow={caseStudyData.postLaunchSection.eyebrow}
                  metrics={caseStudyData.postLaunchSection.metrics}
                  images={caseStudyData.postLaunchSection.images}
                />
              </section>
            </div>
          )}

          {/* Technical Implementation Section */}
          {caseStudyData.technicalImplementation && (
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
              <section id="technical" data-section="technical" aria-labelledby="technical-heading" className="section-snap scroll-mt-[calc(var(--header-height,64px)+1rem)]">
                <h2 id="technical-heading" className="sr-only">Technical Implementation Section</h2>
                <TechnicalImplementationSection implementation={caseStudyData.technicalImplementation} />
              </section>
            </div>
          )}

          
          {/* Tags */}
          {caseStudyData.tags?.length ? (
            <div className="flex flex-wrap justify-center gap-2 py-8">
              {caseStudyData.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="px-3 py-1.5">
                  {tag}
                </Badge>
              ))}
            </div>
          ) : null}

          {/* Client Testimonial Section — after the work, not before it.
              It used to sit directly under the hero, so the first thing on a
              case study was a colleague's opinion rather than the case study.
              It reads as a closing endorsement down here instead. */}
          {caseStudyData.clientTestimonial && (
            <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] mb-12">
              <ClientTestimonialSection testimonial={caseStudyData.clientTestimonial} />
            </div>
          )}

          {/* The engagement behind the work. Additive, measured 2026-12-14:
              0 of 5 live case studies linked to any /services page, while
              every service page lists case studies as proof. Renders nothing
              for a study no service claims as proof. */}
          <CaseStudyServiceLinks caseStudySlug={caseStudyData.id} />

          {/* Related Case Study Section */}
          <section id="more-work" data-section="more-work" aria-labelledby="more-work-heading" className="section-snap mb-12 py-8 scroll-mt-[calc(var(--header-height,64px)+1rem)]">
            <span id="more-work-heading" className="sr-only">More work</span>
            <SingleCaseStudyPreview currentProjectId={caseStudyData.id} />
          </section>
          
          {/* Contact Section */}
          <section id="contact-section" data-section="contact-section" aria-labelledby="contact-heading" className="section-snap py-12 md:py-16 scroll-mt-[calc(var(--header-height,64px)+1rem)]">
            <span id="contact-heading" className="sr-only">Contact</span>
            <CaseStudyContactSection />
          </section>
          </div>
        </main>
      </div>
      
      <Footer />
    </>
  );
};

export default StructuredCaseStudyLayout;
