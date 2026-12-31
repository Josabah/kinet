import { type ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { TechIconRow } from '@/components/capabilityTechIcons';
import { brand } from '@/config/seo';
import { getProjectBySlug, projects } from '@/data/projects';
import { buildProjectJsonLd, projectSeoDescription } from '@/lib/seoJsonLd';

const CaseStudySection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="border-t border-heading/[0.09] pt-8 md:pt-10">
    <h2 className="font-display text-h5 sm:text-h4 font-bold text-heading mb-3">{title}</h2>
    <p className="text-body text-muted-foreground leading-relaxed max-w-[62ch]">{children}</p>
  </section>
);

const ProjectCaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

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
            className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-heading mb-6"
          >
            All projects
          </Link>

          <header className="max-w-3xl mb-10 md:mb-12">
            <h1 className="font-display text-h2 md:text-h1 font-bold text-heading text-balance">
              {project.name}
            </h1>
            <p className="mt-3 text-lead text-muted-foreground">{project.category}</p>

            <div className="mt-6">
              <TechIconRow technologies={project.stack} className="justify-start" />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-action"
              >
                {project.urlLabel ?? 'Visit live site'}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </a>
            </div>
          </header>

          {project.metrics && project.metrics.length > 0 && (
            <dl className="mb-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-heading/[0.10] py-7 md:mb-12 md:grid-cols-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dd className="font-display text-h4 sm:text-h3 font-bold tracking-[-0.025em] text-heading tabular-nums">
                    {metric.value}
                  </dd>
                  <dt className="mt-1 text-xs sm:text-sm text-muted-foreground">{metric.label}</dt>
                </div>
              ))}
            </dl>
          )}

          <figure className="surface-card p-3 sm:p-4 mb-14 md:mb-20">
            <div className="surface-card-inner overflow-hidden bg-muted/40 aspect-[16/9]">
              <img
                src={project.heroImage}
                alt={`${project.name} primary screenshot`}
                className="block h-full w-full object-cover object-top"
                decoding="async"
              />
            </div>
          </figure>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="grid gap-8 md:gap-10 content-start">
              <CaseStudySection title="Background">{project.problem}</CaseStudySection>
              <CaseStudySection title="What we built">{project.built}</CaseStudySection>
              <CaseStudySection title="Results">{project.outcome}</CaseStudySection>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <aside className="border-t border-heading/[0.09] pt-8 md:pt-10 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
                <h2 className="font-display text-h5 sm:text-h4 font-bold text-heading mb-6">
                  Engineering highlights
                </h2>
                <ol className="divide-y divide-heading/[0.08] m-0 p-0 list-none">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-4 first:pt-0 last:pb-0">
                      <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums pt-1">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm sm:text-body text-foreground/85 leading-relaxed">
                        {item}
                      </p>
                    </li>
                  ))}
                </ol>
              </aside>
            )}
          </div>
        </article>

        {/* Real mobile app captures framed inside concentric bezels */}
        {project.mobileScreenshots && project.mobileScreenshots.length > 0 && (
          <section className="section-padding bg-section-alt border-y border-heading/[0.06]">
            <div className="container mx-auto max-w-6xl px-6">
              <header className="section-header">
                <h2 className="font-display text-h4 sm:text-h3 font-bold text-heading">
                  Mobile app screens
                </h2>
                <p className="mt-2 text-body text-muted-foreground max-w-[52ch]">
                  Captured directly from the live Android build on device.
                </p>
              </header>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {project.mobileScreenshots.map((shot) => (
                  <figure key={shot.src} className="flex flex-col items-center">
                    <div className="w-full max-w-[232px] rounded-[28px] bg-heading p-2 shadow-[0_18px_36px_-14px_rgba(16,24,40,0.3)]">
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

        {project.screenshots.length > 1 && (
          <section className="section-padding">
            <div className="container mx-auto max-w-6xl px-6">
              <h2 className="font-display text-h4 sm:text-h3 font-bold text-heading mb-8">
                More web screens
              </h2>
              <div
                className={
                  project.screenshots.length === 2
                    ? 'grid gap-6 max-w-4xl'
                    : 'grid gap-6 md:grid-cols-2'
                }
              >
                {project.screenshots.slice(1).map((shot) => (
                  <figure
                    key={shot.src}
                    className={`surface-card p-3 flex flex-col${shot.wide ? ' md:col-span-2' : ''}`}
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

        <section className="section-padding bg-section-alt border-t border-heading/[0.06]">
          <div className="container mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
                  Next case study
                </p>
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="mt-2 inline-block font-display text-h4 sm:text-h3 font-bold text-heading underline decoration-heading/25 underline-offset-[0.2em] transition-colors duration-150 hover:decoration-heading"
                >
                  {nextProject.name}
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">{nextProject.category}</p>
              </div>

              <div className="md:text-right">
                <p className="text-sm text-muted-foreground mb-4">
                  Working on something similar? Replies within one business day.
                </p>
                <Link to="/contact" className="btn-primary min-w-[220px]">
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
