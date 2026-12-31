import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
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
  const ref = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  if (posts.length === 0) return null;

  const [featured, ...rest] = posts.slice(0, 4);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !sheenRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    sheenRef.current.style.setProperty('--wx', `${e.clientX - rect.left}px`);
    sheenRef.current.style.setProperty('--wy', `${e.clientY - rect.top}px`);
    sheenRef.current.style.opacity = '1';
  };

  const handlePointerLeave = () => {
    if (sheenRef.current) sheenRef.current.style.opacity = '0';
  };

  return (
    <section
      id="writing"
      className="relative z-[15] -mt-7 sm:-mt-10 rounded-t-[28px] sm:rounded-t-[40px] bg-section-alt pt-20 pb-28 sm:pt-24 sm:pb-32 md:pt-28 md:pb-36 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_-20px_52px_-22px_rgba(16,24,40,0.16)] scroll-mt-20"
    >
      <div ref={ref} className="container mx-auto max-w-6xl px-6">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="section-header mx-auto max-w-2xl text-center"
        >
          <h2 className="section-title text-h3 sm:text-h2">Writings</h2>
          <p className="section-lead mx-auto max-w-[54ch] text-balance">
            Practical notes on product, engineering, and the work of shipping reliable software.
          </p>
        </motion.header>

        {featured && (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.34,
              delay: prefersReducedMotion ? 0 : 0.05,
              ease: easeOutQuint,
            }}
          >
            {/* Concentric: 24px outer - 12px padding = 12px inner */}
            <Link
              to={blogPath(featured.slug)}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="surface-card group relative grid gap-6 overflow-hidden p-3 hover:-translate-y-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-center md:gap-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt"
            >
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(320px circle at var(--wx, 35%) var(--wy, 45%), rgba(255, 90, 0, 0.055) 0%, rgba(29, 78, 158, 0.025) 48%, transparent 74%)',
                }}
              />

              <div className="relative z-10 min-w-0 px-3 pb-4 pt-1 md:py-6 md:pl-7 md:pr-2">
                <h3 className="font-display text-h4 sm:text-[1.875rem] font-bold tracking-[-0.025em] leading-[1.12] text-heading text-balance">
                  {featured.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-muted-foreground tabular-nums">
                  <time dateTime={featured.date}>{formatPostDate(featured.date)}</time>
                  <span className="mx-2 text-heading/25" aria-hidden="true">
                    ·
                  </span>
                  {formatReadingTime(featured.readingMinutes)}
                </p>

                <p className="mt-4 text-body text-foreground/85 leading-relaxed max-w-[44ch]">
                  {featured.description}
                </p>

                <span className="mt-7 inline-flex w-fit items-center text-sm font-semibold text-primary transition-colors duration-150 group-hover:text-[#E55100]">
                  Read essay
                </span>
              </div>

              {featured.cover && (
                <figure className="relative z-10 surface-card-inner order-first overflow-hidden bg-muted/40 aspect-[16/10] md:order-none md:aspect-[4/3]">
                  <img
                    src={featured.cover}
                    alt={featured.coverAlt ?? ''}
                    className="block h-full w-full object-cover transition-transform duration-500 ease-out-quint group-hover:scale-[1.02]"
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
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.3,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: easeOutQuint,
            }}
            className="mt-6 flex flex-col gap-1"
          >
            {rest.map((post) => (
              <li key={post.slug}>
                <Link
                  to={blogPath(post.slug)}
                  className="group grid gap-1.5 rounded-[18px] px-5 py-4 transition-colors duration-150 hover:bg-heading/[0.03] sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt"
                >
                  <h3 className="font-display text-h6 font-semibold tracking-[-0.015em] text-heading transition-colors duration-150 group-hover:text-primary">
                    {post.title}
                  </h3>
                  <p className="text-xs font-medium text-muted-foreground tabular-nums shrink-0">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                    <span className="mx-1.5 text-heading/25" aria-hidden="true">
                      ·
                    </span>
                    {formatReadingTime(post.readingMinutes)}
                  </p>
                </Link>
              </li>
            ))}
          </motion.ol>
        )}

        <div className="mt-10 md:mt-12 text-center">
          <Link to={blogsPath()} className="btn-quiet group inline-flex items-center gap-1.5 px-6">
            All writings
            <ChevronRight
              className="h-4 w-4 shrink-0 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeWriting;
