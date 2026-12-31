import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import ProjectShowcaseCard from '@/components/projects/ProjectShowcaseCard';
import { featuredHomeProjects } from '@/data/projects';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const HomeProjects = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });
  const prefersReducedMotion = useReducedMotion();
  const [leadProject, ...restFeatured] = featuredHomeProjects;

  return (
    <section
      id="projects"
      className="relative z-20 -mt-7 sm:-mt-10 rounded-[28px] sm:rounded-[40px] bg-section-alt pt-20 pb-20 sm:pt-24 sm:pb-24 md:pt-28 md:pb-28 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_-20px_52px_-22px_rgba(16,24,40,0.16),0_22px_52px_-24px_rgba(16,24,40,0.14)] scroll-mt-16"
    >
      <div ref={ref} className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="max-w-2xl mx-auto text-center section-header"
        >
          <h2 className="section-title text-h3 sm:text-h2">Selected work</h2>
          <p className="section-lead mx-auto max-w-[54ch] text-balance">
            Customer-facing platforms and mobile apps running in production for real users and real revenue.
          </p>
        </motion.header>

        {/* Flagship spans 2 columns; next 4 featured builds form a balanced 2x2 grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {leadProject && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.34, delay: prefersReducedMotion ? 0 : 0.04, ease: easeOutQuint }}
              className="sm:col-span-2"
            >
              <ProjectShowcaseCard project={leadProject} variant="featured" />
            </motion.div>
          )}
          {restFeatured.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.32,
                delay: prefersReducedMotion ? 0 : 0.08 + index * 0.05,
                ease: easeOutQuint,
              }}
            >
              <ProjectShowcaseCard project={project} variant="grid" />
            </motion.div>
          ))}
        </div>

        <div className="mt-10 md:mt-12 text-center">
          <Link to="/projects" className="btn-quiet group inline-flex items-center gap-1.5 px-6">
            View all projects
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

export default HomeProjects;
