import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  blogPath,
  blogsPath,
  formatPostDate,
  formatReadingTime,
  getPublishedPosts,
} from '@/lib/blog';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const HomeWriting = () => {
  const posts = getPublishedPosts();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  if (posts.length === 0) return null;

  const [featured, ...rest] = posts.slice(0, 4);

  return (
    <section
      id="writing"
      className="section-padding relative bg-section-alt border-t border-heading/[0.06] pb-24 md:pb-32 scroll-mt-20"
    >
      <div ref={ref} className="container mx-auto max-w-6xl px-6">
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="section-header mx-auto max-w-prose text-center"
        >
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-primary">
            Essays
          </p>
          <h2 className="section-title text-h3 sm:text-h2">Writing</h2>
          <p className="section-lead mx-auto max-w-[54ch] text-balance">
            Practical notes on product, engineering, and the work of shipping reliable software.
          </p>
        </motion.header>

        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.32, delay: 0.05, ease: easeOutQuint }}
            className="mx-auto max-w-5xl"
          >
            <Link
              to={blogPath(featured.slug)}
              className="surface-card group grid gap-6 p-4 sm:p-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-section-alt"
            >
              <div className="min-w-0 px-2 py-2 sm:px-4 sm:py-4">
                <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.06em] text-muted-foreground tabular-nums">
                  <time dateTime={featured.date}>{formatPostDate(featured.date)}</time>
                  <span className="mx-2 text-heading/25" aria-hidden>
                    /
                  </span>
                  {formatReadingTime(featured.readingMinutes)}
                </p>

                <h3 className="font-display text-h4 md:text-h3 font-bold tracking-[-0.02em] leading-[1.12] text-heading text-balance transition-colors duration-150 group-hover:text-heading/80">
                  {featured.title}
                </h3>

                <p className="mt-4 text-body text-muted-foreground leading-relaxed max-w-[48ch]">
                  {featured.description}
                </p>

                <span className="mt-6 inline-flex text-sm font-semibold text-heading underline decoration-heading/30 underline-offset-[0.26em] transition-colors duration-150 group-hover:decoration-primary group-hover:text-primary">
                  Read essay
                </span>
              </div>

              {featured.cover && (
                <figure className="surface-card-inner order-first overflow-hidden bg-muted/40 lg:order-none">
                  <img
                    src={featured.cover}
                    alt={featured.coverAlt ?? ''}
                    className="block w-full aspect-[16/10] lg:aspect-[4/3] object-cover transition-transform duration-500 ease-out-quint group-hover:scale-[1.025]"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              )}
            </Link>
          </motion.article>
        )}

        {rest.length > 0 && (
          <motion.ol
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.1, ease: easeOutQuint }}
            className="mx-auto mt-10 max-w-5xl border-t border-heading/[0.10] divide-y divide-heading/[0.10]"
          >
            {rest.map((post) => (
              <li key={post.slug}>
                <Link
                  to={blogPath(post.slug)}
                  className="group grid gap-2 py-6 sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-section-alt"
                >
                  <p className="font-mono text-xs text-muted-foreground tabular-nums">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  </p>
                  <h3 className="font-display text-h6 font-bold text-heading transition-colors duration-150 group-hover:text-primary">
                    {post.title}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums shrink-0">
                    {formatReadingTime(post.readingMinutes)}
                  </span>
                </Link>
              </li>
            ))}
          </motion.ol>
        )}

        <div className="mt-10 md:mt-12 text-center">
          <Link to={blogsPath()} className="btn-quiet px-6">
            All writing
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeWriting;
