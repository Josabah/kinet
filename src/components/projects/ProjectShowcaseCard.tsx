import { Link } from 'react-router-dom';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

type ProjectShowcaseCardProps = {
  project: Project;
  variant?: 'marquee' | 'grid' | 'featured';
  decorative?: boolean;
};

const ProjectShowcaseCard = ({
  project,
  variant = 'grid',
  decorative = false,
}: ProjectShowcaseCardProps) => {
  const isMarquee = variant === 'marquee';
  const isFeatured = variant === 'featured';

  if (isFeatured) {
    return (
      <Link
        to={`/projects/${project.slug}`}
        tabIndex={decorative ? -1 : undefined}
        className="group block rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt sm:col-span-2"
      >
        <article className="surface-card grid gap-6 p-3 sm:p-4 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-center md:gap-8">
          <div className="surface-card-inner overflow-hidden bg-muted/40 aspect-[16/9]">
            <img
              src={project.heroImage}
              alt={`${project.name} screenshot`}
              className="block h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="flex flex-col px-2 pb-3 pt-1 md:py-4 md:pr-6 md:pl-0">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-h4 font-bold text-heading tracking-[-0.02em]">
              {project.name}
            </h3>
            <p className="mt-3 text-body text-muted-foreground leading-relaxed">
              {project.summary ?? project.outcome}
            </p>
            {project.metrics && project.metrics.length > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-heading/[0.08] pt-4">
                {project.metrics.slice(0, 4).map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs text-muted-foreground">{metric.label}</dt>
                    <dd className="mt-0.5 font-display text-base font-bold text-heading tabular-nums">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <span className="mt-6 inline-flex w-fit items-center text-sm font-semibold text-heading underline decoration-heading/25 underline-offset-[0.26em] transition-colors duration-150 group-hover:decoration-heading">
              Read case study
            </span>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={decorative ? -1 : undefined}
      className={cn(
        'group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        isMarquee
          ? 'w-[min(74vw,260px)] sm:w-[min(64vw,320px)] md:w-[400px] shrink-0 snap-start rounded-[20px]'
          : 'rounded-[24px]',
      )}
    >
      <article
        className={cn(
          'surface-card flex h-full flex-col',
          isMarquee ? 'p-2 rounded-[20px]' : 'p-3',
        )}
      >
        <div
          className={cn(
            'overflow-hidden bg-muted/40 aspect-[16/9]',
            isMarquee ? 'rounded-[12px]' : 'surface-card-inner',
          )}
        >
          <img
            src={project.heroImage}
            alt={decorative ? '' : `${project.name} screenshot`}
            className="block h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className={cn('flex flex-1 flex-col', isMarquee ? 'px-2 pb-2 pt-3' : 'px-3 pb-3 pt-4')}>
          <p className="text-xs font-medium text-muted-foreground">{project.category}</p>
          <h3
            className={cn(
              'font-display font-bold text-heading tracking-[-0.015em]',
              isMarquee ? 'mt-1 text-base leading-snug' : 'mt-1.5 text-h5 leading-snug',
            )}
          >
            {project.name}
          </h3>
          {!isMarquee && project.metrics && project.metrics.length >= 2 && (
            <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-heading/[0.07] pt-3 text-xs sm:text-sm tabular-nums">
              {project.metrics.slice(0, 2).map((metric) => (
                <span key={metric.label} className="text-muted-foreground">
                  <strong className="font-semibold text-heading">{metric.value}</strong>{' '}
                  {metric.label}
                </span>
              ))}
            </div>
          )}
          {!isMarquee && (
            <span className="mt-auto pt-4 inline-flex w-fit items-center text-sm font-medium text-heading/75 transition-colors duration-150 group-hover:text-heading">
              Read case study
            </span>
          )}
        </div>
      </article>
    </Link>
  );
};

export default ProjectShowcaseCard;
