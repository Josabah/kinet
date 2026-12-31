import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { marqueeProjects, type Project } from '@/data/projects';
import { cn } from '@/lib/utils';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const verifiedReach = [
  {
    num: '15,686',
    suffix: '+',
    label: 'Havan Academy learners',
    to: '/projects/havanacademy',
  },
  {
    num: '8,535',
    suffix: '+',
    label: 'UAT Model accounts',
    to: '/projects/uatmodel',
  },
  {
    num: '14,172',
    suffix: '+',
    label: 'FreshmanExam questions',
    to: '/projects/freshmanexam',
  },
  {
    num: '15.7K',
    suffix: '+',
    label: 'Organic search clicks',
    to: '/projects',
  },
] as const;

const DarkShowcaseCard = ({
  project,
  decorative = false,
}: {
  project: Project;
  decorative?: boolean;
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, [project.heroImage]);

  return (
    <Link
      to={`/projects/${project.slug}`}
      tabIndex={decorative ? -1 : undefined}
      className="group block w-[min(76vw,268px)] sm:w-[310px] md:w-[356px] shrink-0 rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#071124]"
    >
      {/* Concentric dark obsidian gallery bezel: 20px outer - 8px padding = 12px inner */}
      <article className="relative flex h-full flex-col overflow-hidden rounded-[20px] bg-white/[0.045] p-2 shadow-[0_24px_50px_-18px_rgba(2,6,16,0.78),0_0_0_1px_rgba(255,255,255,0.10),inset_0_1px_0_rgba(255,255,255,0.15)] transition-[transform,background-color,box-shadow] duration-300 ease-out-quint group-hover:-translate-y-1 group-hover:bg-white/[0.075] group-hover:shadow-[0_30px_60px_-18px_rgba(2,6,16,0.86),0_0_0_1px_rgba(255,255,255,0.20),inset_0_1px_0_rgba(255,255,255,0.24)]">
        {/* Subtle uniform top-edge glass sheen across all bezels */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/[0.05] to-transparent"
        />

        <div
          className={cn(
            'relative overflow-hidden rounded-[12px] aspect-[16/9] bg-[#0B1730]',
            !loaded && 'image-skeleton-dark',
          )}
        >
          <img
            ref={imgRef}
            src={project.heroImage}
            alt={decorative ? '' : `${project.name} screenshot`}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className={cn(
              'block h-full w-full object-cover object-top transition-[transform,opacity,filter] duration-500 ease-out-quint brightness-[0.86] saturate-[0.88] group-hover:scale-[1.025] group-hover:brightness-100 group-hover:saturate-100',
              loaded ? 'opacity-100' : 'opacity-0',
            )}
            loading="eager"
            decoding="async"
          />
          {/* Subtle cool mat veil narrows luminance gap between bright and dark product shots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[12px] bg-[#071124]/[0.14] shadow-[inset_0_0_24px_rgba(7,17,36,0.22)] ring-1 ring-inset ring-white/[0.08] transition-opacity duration-300 group-hover:opacity-0"
          />
        </div>

        <div className="min-w-0 px-2 pt-2.5 pb-1.5">
          <p className="truncate text-[11px] font-medium text-slate-400">
            {project.category}
          </p>
          <h3 className="mt-0.5 truncate font-display text-[15px] font-bold tracking-[-0.015em] text-[#F8F9FA] leading-snug transition-colors duration-150 group-hover:text-white">
            {project.name}
          </h3>
        </div>
      </article>
    </Link>
  );
};

const FeaturedWork = ({
  heroRef,
}: {
  heroRef?: React.RefObject<HTMLElement | null>;
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isHeld, setIsHeld] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle scroll-linked lateral glide couples the showcase reel to the hero's scroll depth.
  const reelShiftX = useTransform(scrollYProgress, [0, 1], [0, -64]);

  return (
    <div
      aria-label="Featured client work"
      className="relative z-10 mt-9 sm:mt-10 md:mt-11"
    >
      {/* Ambient cobalt + warm orange studio glow centered behind the showcase track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] h-[280px] w-[min(92vw,960px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 38% 50%, rgba(37, 99, 235, 0.28) 0%, transparent 72%), radial-gradient(ellipse 46% 50% at 68% 55%, rgba(255, 90, 0, 0.18) 0%, transparent 74%)',
        }}
      />

      {/* Seamless edge-faded panoramic gallery reel (pauses on hover, focus, or touch/press) */}
      <div
        onPointerDown={() => setIsHeld(true)}
        onPointerUp={() => setIsHeld(false)}
        onPointerCancel={() => setIsHeld(false)}
        onPointerLeave={() => setIsHeld(false)}
        onFocus={() => setIsHeld(true)}
        onBlur={() => setIsHeld(false)}
        className="relative overflow-hidden py-3"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
        }}
      >
        <motion.div style={prefersReducedMotion || !heroRef ? undefined : { x: reelShiftX }}>
          <div
            className="flex w-max work-marquee-track"
            style={isHeld ? { animationPlayState: 'paused' } : undefined}
          >
            <div className="flex gap-4 pr-4 sm:gap-5 sm:pr-5 md:gap-6 md:pr-6">
              {marqueeProjects.map((project) => (
                <DarkShowcaseCard key={project.slug} project={project} />
              ))}
            </div>
            {/* Duplicate visual track hidden from assistive tech and keyboard focus */}
            <div
              aria-hidden="true"
              className="flex gap-4 pr-4 sm:gap-5 sm:pr-5 md:gap-6 md:pr-6"
            >
              {marqueeProjects.map((project) => (
                <DarkShowcaseCard
                  key={`${project.slug}-dup`}
                  project={project}
                  decorative
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating proof constellation — centered symmetrically and linked to case studies */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.22, ease: easeOutQuint }}
        className="container mx-auto mt-7 sm:mt-8 md:mt-9 max-w-5xl px-6"
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:gap-x-8 md:grid-cols-4 md:gap-x-0 md:gap-y-0">
          {verifiedReach.map((item, idx) => (
            <div
              key={item.label}
              className="relative min-w-0 md:px-6 md:text-center"
            >
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute left-0 top-1/2 h-9 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/[0.16] to-transparent"
                />
              )}
              <Link
                to={item.to}
                className="group flex w-full flex-col items-start md:items-center rounded-lg py-1 transition-transform duration-200 ease-out-quint hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#071124]"
              >
                <dd className="font-display text-[1.625rem] sm:text-h4 font-bold tracking-[-0.025em] text-[#F8F9FA] tabular-nums leading-none transition-colors duration-150 group-hover:text-white">
                  {item.num}
                  <span className="text-[#FF6E26]">{item.suffix}</span>
                </dd>
                <dt className="mt-2 text-xs text-slate-400 leading-snug transition-colors duration-150 group-hover:text-slate-200">
                  {item.label}
                </dt>
              </Link>
            </div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
};

export default FeaturedWork;
