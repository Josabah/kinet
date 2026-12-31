import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MarkdownContent from '@/components/blog/MarkdownContent';
import SeoHead from '@/components/SeoHead';
import { getProjectBySlug } from '@/data/projects';
import { blogsPath, blogPath, formatPostDate, formatReadingTime, getPostBySlug } from '@/lib/blog';
import { buildBlogPostingJsonLd } from '@/lib/seoJsonLd';
import { brand } from '@/config/seo';
import './Blog.css';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const prefersReducedMotion = useReducedMotion();
  const relatedProject = getProjectBySlug('uatmodel');

  if (!post) {
    return <Navigate to={blogsPath()} replace />;
  }

  const canonicalPath = blogPath(post.slug);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title={`${post.title} | ${brand.name}`}
        description={post.description}
        path={canonicalPath}
        ogType="article"
        image={post.cover}
        imageAlt={post.coverAlt ?? post.title}
        publishedTime={post.date}
        jsonLd={buildBlogPostingJsonLd(post)}
      />
      <Header />
      <main id="main-content" className="flex-1 pt-24 md:pt-28" tabIndex={-1}>
        <article id="blog-article" className="container mx-auto max-w-6xl px-6 pb-20 md:pb-24">
          <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: easeOutQuint }}
            className="mx-auto max-w-[46rem]"
          >
            <Link
              to={blogsPath()}
              className="mb-8 inline-flex min-h-10 items-center gap-1.5 rounded-sm text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              All writings
            </Link>

            <h1 className="font-display text-[2rem] sm:text-[2.625rem] md:text-[3rem] font-bold tracking-[-0.03em] leading-[1.08] text-heading text-balance">
              {post.title}
            </h1>

            {post.description && (
              <p className="mt-4 max-w-[56ch] text-lead text-muted-foreground leading-[1.55]">
                {post.description}
              </p>
            )}

            <p className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-muted-foreground tabular-nums">
              <span className="text-heading/80">{brand.founderName}, Founder</span>
              <span className="text-heading/25" aria-hidden="true">
                ·
              </span>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span className="text-heading/25" aria-hidden="true">
                ·
              </span>
              <span>{formatReadingTime(post.readingMinutes)}</span>
            </p>
          </motion.header>

          {post.cover && (
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, delay: prefersReducedMotion ? 0 : 0.05, ease: easeOutQuint }}
              className="surface-card mx-auto mt-10 mb-14 max-w-4xl p-3 sm:p-3.5 md:mt-12 md:mb-16"
            >
              <div className="surface-card-inner relative overflow-hidden bg-muted/40">
                <img
                  src={post.cover}
                  alt={post.coverAlt ?? ''}
                  className="block h-auto w-full"
                  decoding="async"
                />
                {post.coverCredit && (
                  <figcaption className="absolute bottom-3 right-3 z-10 max-w-[min(calc(100%-1.5rem),20rem)] rounded-full bg-[#071124]/75 px-3 py-1 text-right text-[11px] font-medium leading-snug text-white backdrop-blur-md">
                    Photo:{' '}
                    {post.coverCreditUrl ? (
                      <a
                        href={post.coverCreditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-white/45 underline-offset-[0.18em] hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      >
                        {post.coverCredit}
                      </a>
                    ) : (
                      post.coverCredit
                    )}
                  </figcaption>
                )}
              </div>
            </motion.figure>
          )}

          <div className="blog-article mx-auto">
            <MarkdownContent content={post.content} />
          </div>
        </article>

        {/* Closing band sitting flush on dark Footer */}
        <section className="rounded-t-[28px] sm:rounded-t-[40px] bg-section-alt py-16 sm:py-20 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_-20px_52px_-24px_rgba(16,24,40,0.12)]">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] md:items-center md:gap-10">
              {relatedProject && (
                <Link
                  to={`/projects/${relatedProject.slug}`}
                  className="surface-card group grid gap-4 overflow-hidden p-3 hover:-translate-y-1 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt"
                >
                  <div className="surface-card-inner overflow-hidden bg-muted/40 aspect-[16/9]">
                    <img
                      src={relatedProject.heroImage}
                      alt={`${relatedProject.name} screenshot`}
                      className="block h-full w-full object-cover object-top transition-transform duration-500 ease-out-quint group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="px-2 pb-2 sm:py-2 sm:pr-4 sm:pl-0">
                    <p className="text-xs font-medium text-muted-foreground">Related work</p>
                    <p className="mt-1 font-display text-h5 font-bold tracking-[-0.02em] text-heading transition-colors duration-150 group-hover:text-primary">
                      {relatedProject.name}
                    </p>
                    {relatedProject.metrics && relatedProject.metrics.length >= 2 && (
                      <p className="mt-1 text-xs sm:text-sm text-muted-foreground tabular-nums">
                        {relatedProject.metrics[0].value} {relatedProject.metrics[0].label.toLowerCase()} ·{' '}
                        {relatedProject.metrics[1].value} {relatedProject.metrics[1].label.toLowerCase()}
                      </p>
                    )}
                  </div>
                </Link>
              )}

              <div className="md:text-right">
                <p className="text-sm text-foreground/80 mb-4">
                  Building a product that needs to hold up in production?
                </p>
                <Link to="/contact" className="btn-primary px-7">
                  Discuss your product
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
