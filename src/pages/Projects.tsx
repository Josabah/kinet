import { useCallback, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectShowcaseCard from '@/components/projects/ProjectShowcaseCard';
import SeoHead from '@/components/SeoHead';
import { useAutoAdvanceTabs } from '@/hooks/useAutoAdvanceTabs';
import { projects, type ProjectGroup } from '@/data/projects';
import { pageSeo } from '@/config/seo';
import { buildProjectsCollectionJsonLd } from '@/lib/seoJsonLd';
import { cn } from '@/lib/utils';

type FilterId = 'all' | ProjectGroup;

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'edtech', label: 'EdTech' },
  { id: 'mobile', label: 'Mobile apps' },
  { id: 'b2b-tools', label: 'B2B & Dev tools' },
  { id: 'web-media', label: 'Web & Media' },
];

const FILTER_IDS = FILTERS.map((filter) => filter.id);
const FILTER_TAB_INTERVAL_MS = 5000;
const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleAutoFilter = useCallback((id: FilterId) => {
    setActiveFilter(id);
  }, []);

  const { isProgressActive, markInteracted, pauseProps } = useAutoAdvanceTabs({
    items: FILTER_IDS,
    activeId: activeFilter,
    onChange: handleAutoFilter,
    intervalMs: FILTER_TAB_INTERVAL_MS,
  });

  const handleFilterSelect = (id: FilterId) => {
    markInteracted();
    setActiveFilter(id);
  };

  const handleFilterKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    markInteracted();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + FILTERS.length) % FILTERS.length;
    setActiveFilter(FILTERS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.groups.includes(activeFilter));

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <SeoHead
        title={pageSeo.projects.title}
        description={pageSeo.projects.description}
        path={pageSeo.projects.path}
        jsonLd={buildProjectsCollectionJsonLd(projects)}
      />
      <Header />
      <main id="main-content" className="relative pt-24 md:pt-28" tabIndex={-1}>
        <section className="section-padding">
          <div className="container relative z-10 mx-auto max-w-6xl px-6">
            <header className="section-header mx-auto max-w-prose text-center">
              <h1 className="section-title text-h2 md:text-h1">Selected work</h1>
              <p className="section-lead mx-auto">
                Production web platforms, offline-first Android apps, financial ledgers, and open-source developer tools built to hold up after launch.
              </p>
            </header>

            <div className="mb-10 flex justify-center">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                {...pauseProps}
                className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl bg-section-alt p-1.5 ring-1 ring-inset ring-heading/[0.08]"
              >
                {FILTERS.map((filter, index) => {
                  const isActive = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => handleFilterSelect(filter.id)}
                      onKeyDown={(e) => handleFilterKeyDown(e, index)}
                      className={cn(
                        'relative isolate inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        isActive ? 'text-heading' : 'text-muted-foreground hover:text-heading',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="projects-filter-pill"
                          transition={{ duration: 0.22, ease: easeOutQuint }}
                          className="absolute inset-0 -z-10 overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(16,24,40,0.06),0_0_0_1px_rgba(16,24,40,0.08)]"
                        >
                          {isProgressActive && (
                            <motion.span
                              key={`${filter.id}-progress`}
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: FILTER_TAB_INTERVAL_MS / 1000, ease: 'linear' }}
                              className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-heading"
                              aria-hidden
                            />
                          )}
                        </motion.span>
                      )}
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
              {visibleProjects.map((project, index) => (
                <ProjectShowcaseCard
                  key={project.slug}
                  project={project}
                  variant={activeFilter === 'all' && index === 0 ? 'featured' : 'grid'}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-section-alt border-t border-heading/[0.06]">
          <div className="container mx-auto max-w-2xl px-6 text-center">
            <h2 className="font-display text-h4 sm:text-h3 font-bold text-heading">
              Building something similar?
            </h2>
            <p className="mt-3 text-body text-muted-foreground max-w-[48ch] mx-auto leading-relaxed">
              We take on a small number of product builds at a time, from initial architecture through production launch.
            </p>
            <div className="mt-8">
              <Link to="/contact" className="btn-primary min-w-[220px]">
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

export default Projects;
