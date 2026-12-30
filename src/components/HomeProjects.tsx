import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ProjectShowcaseCard from '@/components/projects/ProjectShowcaseCard';
import { featuredHomeProjects, projects } from '@/data/projects';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const HomeProjects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [leadProject, ...restFeatured] = featuredHomeProjects;

  return (
    <section id="projects" className="section-padding relative bg-section-alt border-y border-heading/[0.06] scroll-mt-16">
      <div ref={ref} className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="max-w-prose mx-auto text-center section-header"
        >
          <h2 className="section-title text-h3 sm:text-h2">Selected work</h2>
          <p className="section-lead mx-auto">
            Production web platforms, mobile apps, and developer tools built for real traffic, revenue, and operational reliability.
          </p>
        </motion.header>

        {/* Flagship spans 2 columns; next 4 featured builds form a balanced 2x2 grid (zero orphan card) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3, delay: 0.04, ease: easeOutQuint }}
          className="grid gap-5 sm:grid-cols-2 lg:gap-6"
        >
          {leadProject && (
            <ProjectShowcaseCard project={leadProject} variant="featured" />
          )}
          {restFeatured.map((project) => (
            <ProjectShowcaseCard key={project.slug} project={project} variant="grid" />
          ))}
        </motion.div>

        <div className="mt-10 md:mt-12 text-center">
          <Link to="/projects" className="text-action tabular-nums">
            View all {projects.length} projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeProjects;
