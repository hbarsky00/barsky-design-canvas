/** Types for the `?list` imports built by scripts/lib/list-only-data.ts. */
declare module "@/data/blogData?list" {
  import type { BlogPost } from "@/data/blogData";
  export type BlogListing = Omit<BlogPost, "content">;
  export const blogPosts: BlogListing[];
  export const builderPosts: BlogListing[];
  export const practicePosts: BlogListing[];
  export const isBuilderPost: (slug: string) => boolean;
}

declare module "@/data/structuredCaseStudies?list" {
  import type { StructuredCaseStudyData } from "@/data/structuredCaseStudies";
  export type CaseStudyListing = Pick<
    StructuredCaseStudyData,
    "id" | "title" | "description" | "tags" | "seoData"
  >;
  export const getStructuredCaseStudy: (id: string) => CaseStudyListing | null;
}
