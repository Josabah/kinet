import { type ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { TechIconRow } from '@/components/capabilityTechIcons';
import { brand } from '@/config/seo';
import { getProjectBySlug, projects } from '@/data/projects';
import { buildProjectJsonLd, projectSeoDescription } from '@/lib/seoJsonLd';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const CaseStudySection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="font-display text-h5 sm:text-[1.375rem] font-bold tracking-[-0.02em] text-heading">
      {title}
    </h2>
    <p className="mt-3 text-body text-foreground/85 leading-[1.7] max-w-[60ch]">{children}</p>
  </section>
);

const ProjectCaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const prefersReducedMotion = useReducedMotion();

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasMobileScreens = Boolean(project.mobileScreenshots?.length);
  const hasMoreWebScreens = project.screenshots.length > 1;

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <SeoHead
        title={`${project.name} | Projects | ${brand.name}`}
        description={projectSeoDescription(project)}
        path={`/projects/${project.slug}`}
        image={project.heroImage}
        imageAlt={`${project.name}, ${project.category}`}
        jsonLd={buildProjectJsonLd(project)}
      />
      <Header />
      <main id="main-content" className="relative pt-24 md:pt-28" tabIndex={-1}>
        <article className="container relative z-10 mx-auto max-w-6xl px-6 pb-16 md:pb-24">
          <Link
            to="/projects"
            className="mb-8 inline-flex min-h-10 items-center gap-1.5 rounded-sm text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ChevronLeft className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            All projects
          </Link>

          <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: easeOutQuint }}
            className="mb-10 max-w-4xl md:mb-12"
          >
            <h1 className="font-display text-h2 sm:text-[2.75rem] md:text-[3.25rem] font-bold tracking-[-0.03em] leading-[1.06] text-heading text-balance">
              {project.name}
            </h1>
            <p className="mt-3 text-lead text-muted-foreground">{project.category}</p>

            {project.summary && (
              <p className="mt-5 max-w-[60ch] text-body text-foreground/85 leading-[1.68]">
                {project.summary}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-quiet inline-flex items-center gap-1.5 px-5"
              >
                {project.urlLabel ?? 'Visit live site'}
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <TechIconRow technologies={project.stack} monochrome className="justify-start" />
            </div>
          </motion.header>

          {/* Primary hero showcase visual */}
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: prefersReducedMotion ? 0 : 0.05, ease: easeOutQuint }}
            className="surface-card p-3 sm:p-3.5"
          >
            <div className="surface-card-inner overflow-hidden bg-muted/40 aspect-[16/9]">
              <img
                src={project.heroImage}
                alt={`${project.name} primary screenshot`}
                className="block h-full w-full object-cover object-top"
                decoding="async"
              />
            </div>
          </motion.figure>

          {/* Verified metrics strip (no divider lines) */}
          {project.metrics && project.metrics.length > 0 && (
            <dl className="surface-card mt-6 grid grid-cols-2 gap-x-6 gap-y-6 p-6 sm:p-8 md:grid-cols-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dd className="font-display text-h4 sm:text-[1.875rem] font-bold leading-none tracking-[-0.025em] text-heading tabular-nums">
                    {metric.value}
                  </dd>
                  <dt className="mt-2 text-xs sm:text-sm text-muted-foreground leading-snug">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          )}

          {/* Narrative + Highlights split */}
          <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-start lg:gap-16">
            <div className="space-y-10">
              <CaseStudySection title="Background">{project.problem}</CaseStudySection>
              <CaseStudySection title="What we built">{project.built}</CaseStudySection>
              <CaseStudySection title="Results">{project.outcome}</CaseStudySection>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <aside className="surface-card p-6 sm:p-8">
                <h2 className="font-display text-h5 font-bold tracking-[-0.02em] text-heading">
                  Engineering highlights
                </h2>
                <ul className="mt-6 space-y-5 p-0 m-0 list-none">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className="mt-[0.58rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/75"
                      />
                      <p className="text-sm sm:text-body text-foreground/85 leading-relaxed">
                        {item}
                      </p>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </article>

        {/* Real mobile app captures inside a sculpted rounded Mist sheet */}
        {hasMobileScreens && (
          <section className="relative z-10 rounded-[28px] sm:rounded-[40px] bg-section-alt py-20 sm:py-24 md:py-28 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_-20px_52px_-24px_rgba(16,24,40,0.12),0_20px_52px_-24px_rgba(16,24,40,0.12)]">
            <div className="container mx-auto max-w-6xl px-6">
              <header className="section-header mx-auto max-w-2xl text-center">
                <h2 className="font-display text-h4 sm:text-h3 font-bold tracking-[-0.025em] text-heading">
                  Mobile app screens
                </h2>
                <p className="mt-3 text-body text-muted-foreground max-w-[52ch] mx-auto text-balance">
                  Captured directly from the live Android build on device.
                </p>
              </header>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {project.mobileScreenshots!.map((shot) => (
                  <figure key={shot.src} className="flex flex-col items-center">
                    <div className="w-full max-w-[232px] rounded-[28px] bg-[#081329] p-2 shadow-[0_18px_36px_-14px_rgba(16,24,40,0.3)] ring-1 ring-inset ring-white/10">
                      <div className="aspect-[720/1512] overflow-hidden rounded-[20px] bg-white">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          className="block h-full w-full object-cover object-top"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                    {shot.caption && (
                      <figcaption className="mt-4 max-w-[24ch] text-center text-xs text-muted-foreground leading-relaxed">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {hasMoreWebScreens && (
          <section className="py-20 sm:py-24 md:py-28">
            <div className="container mx-auto max-w-6xl px-6">
              <header className="section-header mx-auto max-w-2xl text-center">
                <h2 className="font-display text-h4 sm:text-h3 font-bold tracking-[-0.025em] text-heading">
                  More web screens
                </h2>
              </header>
              <div
                className={
                  project.screenshots.length === 2
                    ? 'mx-auto grid max-w-4xl gap-6'
                    : 'grid gap-6 md:grid-cols-2'
                }
              >
                {project.screenshots.slice(1).map((shot) => (
                  <figure
                    key={shot.src}
                    className={`surface-card flex flex-col p-3${shot.wide ? ' md:col-span-2' : ''}`}
                  >
                    <div className="surface-card-inner overflow-hidden bg-muted/40 aspect-[16/9]">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        className="block h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    {shot.caption && (
                      <figcaption className="px-2 pt-3 pb-1 text-xs sm:text-sm text-muted-foreground leading-snug">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Closing band sitting flush on dark Footer */}
        <section className="rounded-t-[28px] sm:rounded-t-[40px] bg-section-alt py-16 sm:py-20 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_-20px_52px_-24px_rgba(16,24,40,0.12)]">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-12">
              <Link
                to={`/projects/${nextProject.slug}`}
                className="surface-card group grid gap-5 overflow-hidden p-3 hover:-translate-y-1 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt"
              >
                <div className="surface-card-inner overflow-hidden bg-muted/40 aspect-[16/9]">
                  <img
                    src={nextProject.heroImage}
                    alt={`${nextProject.name} screenshot`}
                    className="block h-full w-full object-cover object-top transition-transform duration-500 ease-out-quint group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="px-2 pb-2 sm:py-2 sm:pr-4 sm:pl-0">
                  <p className="text-xs font-medium text-muted-foreground">Next case study</p>
                  <p className="mt-1 font-display text-h5 font-bold tracking-[-0.02em] text-heading transition-colors duration-150 group-hover:text-primary">
                    {nextProject.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{nextProject.category}</p>
                </div>
              </Link>

              <div className="lg:text-right">
                <p className="text-body text-foreground/85 max-w-[36ch] lg:ml-auto">
                  Working on something similar? Replies within one business day.
                </p>
                <Link to="/contact" className="btn-primary mt-5 min-w-[220px]">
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

export default ProjectCaseStudy;
