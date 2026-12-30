import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MarkdownContent from '@/components/blog/MarkdownContent';
import SeoHead from '@/components/SeoHead';
import { blogsPath, blogPath, formatPostDate, formatReadingTime, getPostBySlug } from '@/lib/blog';
import { buildBlogPostingJsonLd } from '@/lib/seoJsonLd';
import { brand } from '@/config/seo';
import './Blog.css';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const article = document.getElementById('blog-article');
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const total = article.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setProgress(total > 0 ? scrolled / total : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [slug]);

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
      <div
        className="blog-progress pointer-events-none fixed top-0 left-0 z-[60] h-0.5 w-full bg-heading origin-left transition-[transform] duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />
      <Header />
      <main id="main-content" className="flex-1 pt-24 md:pt-28" tabIndex={-1}>
        <article id="blog-article" className="container mx-auto max-w-6xl px-6 pb-20 md:pb-24">
          <div className="blog-article mx-auto">
            <Link
              to={blogsPath()}
              className="mb-8 inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-heading"
            >
              All writing
            </Link>

            <header className="mb-10 md:mb-12">
              <p className="text-xs font-medium text-muted-foreground tabular-nums mb-4">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span className="mx-2 text-heading/20">/</span>
                {formatReadingTime(post.readingMinutes)}
                <span className="mx-2 text-heading/20">/</span>
                <span>{brand.founderName}, Founder</span>
              </p>
              <h1 className="font-display text-h3 md:text-h2 font-bold text-heading text-balance">
                {post.title}
              </h1>
              {post.description && (
                <p className="mt-4 text-lead text-muted-foreground leading-relaxed">
                  {post.description}
                </p>
              )}
            </header>

            {post.cover && (
              <figure className="surface-card p-3 mb-12 md:mb-14">
                <div className="surface-card-inner relative overflow-hidden bg-muted/40">
                  <img
                    src={post.cover}
                    alt={post.coverAlt ?? ''}
                    className="block w-full h-auto"
                    decoding="async"
                  />
                  {post.coverCredit && (
                    <figcaption className="absolute bottom-3 right-3 z-10 max-w-[min(calc(100%-1.5rem),20rem)] rounded-md bg-heading/85 px-2.5 py-1 text-right text-[11px] font-medium leading-snug text-white">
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
              </figure>
            )}

            <MarkdownContent content={post.content} />
          </div>
        </article>

        <section className="section-padding bg-section-alt border-t border-heading/[0.06]">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="mx-auto flex max-w-3xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  Related work
                </p>
                <Link
                  to="/projects/uatmodel"
                  className="mt-1.5 inline-block font-display text-h5 font-bold text-heading underline decoration-heading/25 underline-offset-[0.22em] hover:decoration-heading"
                >
                  UAT Model
                </Link>
                <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                  8,535+ registered accounts · 6,094+ completed sittings
                </p>
              </div>
              <Link to="/contact" className="btn-primary px-7 shrink-0">
                Discuss your product
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
