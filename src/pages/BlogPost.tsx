
import React from 'react';
import { imgDims } from "@/utils/imageDims";
import { srcSetFor } from "@/utils/responsiveImage";
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useBlogPostMetadata } from '@/hooks/usePageMetadata';
import { blogPosts, isBuilderPost } from '@/data/blogData';
import WorkWithMe from '@/components/blog/WorkWithMe';
import { InternalLinkEnhancer, RelatedPosts } from '@/components/blog/InternalLinkEnhancer';
import BlogBreadcrumbs from '@/components/seo/BlogBreadcrumbs';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { metadata, loading } = useBlogPostMetadata(slug || '');
  
  // Fallback to static blog data if database doesn't have the post
  const staticPost = blogPosts.find(post => post.slug === slug);
  const post = metadata || staticPost;

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-lg text-gray-600">Loading blog post...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600">The blog post you're looking for doesn't exist.</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const seoData = metadata ? {
    title: metadata.title,
    description: metadata.excerpt,
    featuredImage: metadata.featuredImage,
    author: metadata.author,
    publishedDate: metadata.publishedDate,
    tags: metadata.tags,
    slug: slug || '',
    path: `/blog/${slug}`
  } : {
    title: staticPost!.title,
    description: staticPost!.excerpt,
    featuredImage: staticPost!.coverImage,
    author: staticPost!.author,
    publishedDate: staticPost!.date,
    tags: staticPost!.tags,
    slug: staticPost!.slug,
    path: `/blog/${staticPost!.slug}`
  };

  return (
    <>
      {/* SEO is now handled globally by UnifiedSEO in App.tsx */}
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Header />
        
        <main id="main-content" className="pt-[calc(var(--header-height,64px)+32px)] pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              {/* Featured Image */}
              {(metadata?.featuredImage || staticPost?.coverImage) && (
                <figure className="m-0">
                  {/* Below md the frame keeps the covers' own 16:9. A fixed 384px
                      tall frame on a 343px column cropped both sides, which
                      cut the ends off every cover that carries words. */}
                  <div className="w-full aspect-video md:aspect-auto md:h-96 overflow-hidden">
                    <img {...imgDims(metadata?.featuredImage || staticPost?.coverImage)}
                      src={metadata?.featuredImage || staticPost?.coverImage}
                      srcSet={srcSetFor(metadata?.featuredImage || staticPost?.coverImage)}
                      /* Measured on the live page: the column is 343 at 375,
                         705 at 768, and caps at 832 from 896 up. This is the
                         LCP image on all 50 posts and it was serving the
                         1400px cover to a phone that paints it 343 wide. */
                      sizes="(max-width: 895px) 94vw, 832px"
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {staticPost?.coverCaption && (
                    <figcaption className="px-5 sm:px-8 lg:px-12 pt-4">
                      {/* The measure is in `ch`, so it has to be set at body
                          size; at text-sm it would come out narrower. */}
                      <div className="max-w-measure mx-auto">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {staticPost.coverCaption}
                        </p>
                      </div>
                    </figcaption>
                  )}
                </figure>
              )}
              
              {/* Article Content */}
              <div className="p-5 sm:p-8 lg:p-12">
                {/* Starts the trail, title and byline on the same left edge as
                    the centred body column below. It only insets the left, so
                    a long title can still run past the measure. */}
                <div className="pl-[max(0px,calc((100%-53ch)/2))]">
                  {/* SEO Breadcrumbs */}
                  <BlogBreadcrumbs 
                    currentTitle={post.title} 
                    currentSlug={slug}
                  />
                  
                  <header className="mb-8">
                    <h1 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                      {post.title}
                    </h1>
                    
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-4 text-sm text-gray-600 mb-6">
                      {/* The byline is the only place a reader arriving from
                          search learns who wrote this, and 72% of the search
                          surface lands on practice-track posts that render no
                          WorkWithMe block (growth-backlog items 67 and 69) — so
                          for most arrivals the identity work on `/` and `/about`
                          is never in front of them. The page's own structured
                          data already resolves this author to
                          `https://barskydesign.pro/about` via the Person node's
                          `url`; this makes the rendered page agree with it.

                          Not a conversion block. Item 67 rules out putting a
                          hire-me CTA on the practice track, and this is
                          attribution, not an ask: it answers "who is this",
                          which a practitioner reader has as much reason to ask
                          as a buyer.

                          Linked only when the name is his. `metadata` comes from
                          a remote hook, so a future guest byline must not be
                          pointed at his about page. */}
                      {(() => {
                        const author = metadata?.author || staticPost?.author;
                        return author === 'Hiram Barsky' ? (
                          <span>
                            By{' '}
                            {/* `min-h-[44px] -my-3` is the pattern BlogBreadcrumbs
                                already uses two elements up this page, and it is
                                here for the reason recorded in the design log:
                                shipped bare, this link measured **84x18** and
                                put 48 posts under the site's 44px touch-target
                                standard. The negative margin absorbs the added
                                height so the byline row does not move. */}
                            <Link
                              to="/about"
                              className="inline-flex items-center min-h-[44px] -my-3 underline underline-offset-2 hover:text-primary focus-visible:text-primary transition-colors duration-200"
                            >
                              {author}
                            </Link>
                          </span>
                        ) : (
                          <span>By {author}</span>
                        );
                      })()}
                      <span className="hidden sm:inline" aria-hidden="true">•</span>
                      <time dateTime={metadata?.publishedDate || staticPost?.date}>
                        {metadata?.publishedDate || staticPost?.date}
                      </time>
                      <span className="hidden sm:inline" aria-hidden="true">•</span>
                      <span>{staticPost?.readTime || '5 min read'}</span>
                    </div>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {(metadata?.tags || staticPost?.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </header>
                </div>
                
                {/* Article Body */}
                <div className="prose max-w-measure mx-auto">
                  <p className="text-xl text-gray-700 leading-relaxed mb-8">
                    {metadata?.excerpt || staticPost?.excerpt}
                  </p>
                  
                  {/* Enhanced blog content with internal SEO links */}
                  {staticPost?.content && (
                    <div className="article-body prose max-w-measure mx-auto">
                      <InternalLinkEnhancer 
                        content={staticPost.content} 
                        currentSlug={staticPost.slug} 
                      />
                    </div>
                  )}
                  
                  {/* The next step, on the buyer-facing track only. */}
                  {staticPost && isBuilderPost(staticPost.slug) && <WorkWithMe slug={staticPost.slug} />}

                  {/* Related posts section for additional internal linking */}
                  {staticPost && (
                    <RelatedPosts currentSlug={staticPost.slug} maxPosts={3} />
                  )}
                </div>
              </div>
            </motion.article>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default BlogPostPage;
