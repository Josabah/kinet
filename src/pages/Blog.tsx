import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { formatPostDate, formatReadingTime, getPublishedPosts, blogPath } from '@/lib/blog';
import { buildBlogJsonLd } from '@/lib/seoJsonLd';
import { pageSeo } from '@/config/seo';
import './Blog.css';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const Blog = () => {
  const posts = getPublishedPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SeoHead
        title={pageSeo.blog.title}
        description={pageSeo.blog.description}
        path={pageSeo.blog.path}
        jsonLd={buildBlogJsonLd(posts)}
      />
      <Header />
      <main id="main-content" className="flex-1 pt-24 md:pt-28" tabIndex={-1}>
        <section className="section-padding">
          <div className="container mx-auto max-w-6xl px-6">
            <motion.header
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: easeOutQuint }}
              className="section-header mx-auto max-w-prose text-center"
            >
              <h1 className="section-title text-h2 md:text-h1">Writing</h1>
              <p className="section-lead mx-auto">
                Practical notes on product, engineering, and the work of shipping reliable software.
              </p>
            </motion.header>

            {posts.length === 0 ? (
              <p className="mx-auto max-w-prose text-center text-body text-muted-foreground">
                No essays published yet. Check back soon.
              </p>
            ) : (
              <div className="mx-auto max-w-5xl">
                {featured && (
                  <motion.article
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.04, ease: easeOutQuint }}
                    className="blog-entry"
                  >
                    <Link
                      to={blogPath(featured.slug)}
                      className="surface-card blog-entry-featured group block p-4 sm:p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4"
                    >
                      <div className="min-w-0 px-1 py-2 sm:px-3">
                        <p className="text-xs font-medium text-muted-foreground tabular-nums mb-3">
                          <time dateTime={featured.date}>{formatPostDate(featured.date)}</time>
                          <span className="mx-2 text-heading/20">/</span>
                          {formatReadingTime(featured.readingMinutes)}
                        </p>
                        <h2 className="font-display text-h4 md:text-h3 font-bold text-heading text-balance mb-3 group-hover:text-heading/75 transition-colors">
                          {featured.title}
                        </h2>
                        <p className="text-body text-muted-foreground leading-relaxed max-w-[54ch]">
                          {featured.description}
                        </p>
                        <span className="mt-5 inline-flex text-sm font-semibold text-heading underline decoration-heading/25 underline-offset-[0.24em] group-hover:decoration-heading transition-colors">
                          Read essay
                        </span>
                      </div>
                      {featured.cover && (
                        <figure className="surface-card-inner mt-6 overflow-hidden bg-muted/40">
                          <img
                            src={featured.cover}
                            alt={featured.coverAlt ?? ''}
                            className="block w-full aspect-[4/3] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                            decoding="async"
                          />
                        </figure>
                      )}
                    </Link>
                  </motion.article>
                )}

                {rest.length > 0 && (
                  <ol className="mt-10 md:mt-12 border-t border-heading/[0.10] divide-y divide-heading/[0.10]">
                    {rest.map((post, index) => (
                      <motion.li
                        key={post.slug}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.26,
                          delay: 0.06 + index * 0.04,
                          ease: easeOutQuint,
                        }}
                      >
                        <Link
                          to={blogPath(post.slug)}
                          className={`group grid gap-4 py-8 sm:gap-8 md:py-10 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 ${
                            post.cover
                              ? 'sm:grid-cols-[8.5rem_minmax(0,1fr)_minmax(9rem,13rem)]'
                              : 'sm:grid-cols-[8.5rem_minmax(0,1fr)]'
                          }`}
                        >
                          <p className="text-sm text-muted-foreground tabular-nums pt-1">
                            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                          </p>
                          <div className="min-w-0">
                            <h2 className="font-display text-h5 md:text-h4 font-bold text-heading text-balance mb-2 group-hover:text-heading/75 transition-colors">
                              {post.title}
                            </h2>
                            <p className="text-body text-muted-foreground max-w-prose">
                              {post.description}
                            </p>
                          </div>
                          {post.cover && (
                            <figure className="order-first overflow-hidden rounded-xl bg-muted/40 sm:order-none">
                              <img
                                src={post.cover}
                                alt={post.coverAlt ?? ''}
                                className="block w-full aspect-[4/3] object-cover"
                                loading="lazy"
                                decoding="async"
                              />
                            </figure>
                          )}
                        </Link>
                      </motion.li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
