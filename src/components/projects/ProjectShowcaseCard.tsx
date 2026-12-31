import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

type ProjectShowcaseCardProps = {
  project: Project;
  variant?: 'marquee' | 'grid' | 'featured';
  decorative?: boolean;
};

const CardImage = ({
  src,
  alt,
  darkFrame = false,
}: {
  src: string;
  alt: string;
  darkFrame?: boolean;
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div
      className={cn(
        'relative h-full w-full',
        !loaded && (darkFrame ? 'image-skeleton-dark' : 'image-skeleton'),
      )}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          'block h-full w-full object-cover object-top transition-[transform,opacity] duration-500 ease-out-quint group-hover:scale-[1.02]',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
};

const useCardSheen = () => {
  const sheenRef = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !sheenRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    sheenRef.current.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    sheenRef.current.style.setProperty('--sy', `${e.clientY - rect.top}px`);
    sheenRef.current.style.opacity = '1';
  };

  const onPointerLeave = () => {
    if (sheenRef.current) sheenRef.current.style.opacity = '0';
  };

  return { sheenRef, onPointerMove, onPointerLeave };
};

const ProjectShowcaseCard = ({
  project,
  variant = 'grid',
  decorative = false,
}: ProjectShowcaseCardProps) => {
  const isMarquee = variant === 'marquee';
  const isFeatured = variant === 'featured';
  const { sheenRef, onPointerMove, onPointerLeave } = useCardSheen();

  if (isFeatured) {
    return (
      <Link
        to={`/projects/${project.slug}`}
        tabIndex={decorative ? -1 : undefined}
        className="group block rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-section-alt sm:col-span-2"
      >
        {/* Concentric: 24px outer - 12px padding = 12px inner */}
        <article
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
          className="surface-card relative grid gap-6 overflow-hidden p-3 group-hover:-translate-y-1 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-center md:gap-8"
        >
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(320px circle at var(--sx, 60%) var(--sy, 40%), rgba(255, 90, 0, 0.055) 0%, rgba(29, 78, 158, 0.025) 48%, transparent 74%)',
            }}
          />

          <div className="relative z-10 surface-card-inner overflow-hidden bg-[#081329] aspect-[16/9]">
            <CardImage
              src={project.heroImage}
              alt={`${project.name} screenshot`}
              darkFrame
            />
          </div>

          <div className="relative z-10 flex flex-col px-3 pb-4 pt-1 md:py-5 md:pr-7 md:pl-1">
            <h3 className="font-display text-h4 sm:text-[1.875rem] font-bold text-heading leading-[1.1] tracking-[-0.025em]">
              {project.name}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-muted-foreground">
              {project.category}
            </p>
            <p className="mt-4 text-body text-foreground/85 leading-relaxed max-w-[44ch]">
              {project.summary ?? project.outcome}
            </p>
            {project.metrics && project.metrics.length > 0 && (
              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4">
                {project.metrics.slice(0, 4).map((metric) => (
                  <div key={metric.label}>
                    <dd className="font-display text-lg sm:text-[1.25rem] font-bold leading-none tracking-[-0.02em] text-heading tabular-nums">
                      {metric.value}
                    </dd>
                    <dt className="mt-1.5 text-xs text-muted-foreground leading-snug">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )}
            <span className="mt-7 inline-flex w-fit items-center text-sm font-semibold text-primary transition-colors duration-150 group-hover:text-[#E55100]">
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
      {/* Concentric: marquee 20px = 12px + 8px; grid 24px = 12px + 12px */}
      <article
        onPointerMove={isMarquee ? undefined : onPointerMove}
        onPointerLeave={isMarquee ? undefined : onPointerLeave}
        className={cn(
          'surface-card relative flex h-full flex-col overflow-hidden group-hover:-translate-y-1',
          isMarquee ? 'p-2 rounded-[20px]' : 'p-3',
        )}
      >
        {!isMarquee && (
          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(280px circle at var(--sx, 50%) var(--sy, 40%), rgba(255, 90, 0, 0.055) 0%, rgba(29, 78, 158, 0.025) 48%, transparent 74%)',
            }}
          />
        )}

        <div
          className={cn(
            'relative z-10 overflow-hidden bg-muted/40 aspect-[16/9]',
            isMarquee ? 'rounded-[12px]' : 'surface-card-inner',
          )}
        >
          <CardImage
            src={project.heroImage}
            alt={decorative ? '' : `${project.name} screenshot`}
          />
        </div>

        <div
          className={cn(
            'relative z-10 flex flex-1 flex-col',
            isMarquee ? 'px-2 pb-2 pt-3' : 'px-3 pb-3 pt-4',
          )}
        >
          <h3
            className={cn(
              'font-display font-bold text-heading tracking-[-0.02em]',
              isMarquee ? 'text-base leading-snug' : 'text-h5 leading-snug',
            )}
          >
            {project.name}
          </h3>
          <p className={cn('text-muted-foreground', isMarquee ? 'mt-0.5 text-xs' : 'mt-1 text-sm')}>
            {project.category}
          </p>
          {!isMarquee && project.metrics && project.metrics.length >= 2 && (
            <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
              {project.metrics.slice(0, 2).map((metric) => (
                <div key={metric.label}>
                  <dd className="font-display text-[1.125rem] font-bold leading-none tracking-[-0.02em] text-heading tabular-nums">
                    {metric.value}
                  </dd>
                  <dt className="mt-1.5 text-xs text-muted-foreground leading-snug">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          )}
          {!isMarquee && (!project.metrics || project.metrics.length < 2) && (
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {project.summary ?? project.outcome}
            </p>
          )}
          {!isMarquee && (
            <span className="mt-auto pt-6 inline-flex w-fit items-center text-sm font-medium text-heading/70 transition-colors duration-150 group-hover:text-primary">
              Read case study
            </span>
          )}
        </div>
      </article>
    </Link>
  );
};

export default ProjectShowcaseCard;
