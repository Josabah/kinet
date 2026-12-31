import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

type Phase = {
  index: string;
  title: string;
  description: string;
};

const phases: Phase[] = [
  {
    index: '01',
    title: 'Lock the Scope',
    description:
      'We skip bloated discovery decks. One focused session aligns us on your customers, core features, and architecture so we can start building right away.',
  },
  {
    index: '02',
    title: 'Clickable Prototype First',
    description:
      'We turn your idea into an interactive prototype right away, so you can click through real screens and flows before we write a single line of production code.',
  },
  {
    index: '03',
    title: 'AI-Native Engineering',
    description:
      'Our engineers use AI-native workflows to clear out boilerplate and ship tested, production-grade code in a fraction of the usual time, with live staging links along the way.',
  },
  {
    index: '04',
    title: 'Launch & 30-Day Cover',
    description:
      'We ship to production, hand over full ownership of the codebase, and stay on for 30 days of free post-launch maintenance so you can stay focused on sales.',
  },
];

const ProcessCard = ({
  phase,
  index,
  isInView,
}: {
  phase: Phase;
  index: number;
  isInView: boolean;
}) => {
  const sheenRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !sheenRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    sheenRef.current.style.setProperty('--px', `${e.clientX - rect.left}px`);
    sheenRef.current.style.setProperty('--py', `${e.clientY - rect.top}px`);
    sheenRef.current.style.opacity = '1';
  };

  const handlePointerLeave = () => {
    if (sheenRef.current) sheenRef.current.style.opacity = '0';
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.34,
        delay: prefersReducedMotion ? 0 : 0.05 + index * 0.06,
        ease: easeOutQuint,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="surface-card group relative overflow-hidden p-7 sm:p-8 flex flex-col text-left hover:-translate-y-1"
    >
      {/* Subtle pointer-follow amber/cobalt sheen matching the stage cards above */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(280px circle at var(--px, 50%) var(--py, 30%), rgba(255, 90, 0, 0.06) 0%, rgba(29, 78, 158, 0.03) 48%, transparent 74%)',
        }}
      />

      {/* Quiet sculpted ghost numeral in the upper-right corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-2 right-5 font-display text-[4.5rem] sm:text-[5.25rem] font-extrabold leading-none tracking-[-0.05em] text-heading/[0.035] tabular-nums transition-[color,transform] duration-500 ease-out-quint group-hover:-translate-y-1 group-hover:text-primary/[0.08]"
      >
        {phase.index}
      </span>

      <h3 className="relative z-10 font-display text-xl font-semibold text-heading tracking-[-0.015em]">
        {phase.title}
      </h3>
      <p className="relative z-10 mt-2.5 text-foreground leading-relaxed max-w-[46ch]">
        {phase.description}
      </p>
    </motion.article>
  );
};

const Process = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative z-10 -mt-7 sm:-mt-10 bg-background pt-24 pb-24 sm:pt-28 sm:pb-28 md:pt-32 md:pb-32 scroll-mt-16"
    >
      <div ref={ref} className="container mx-auto max-w-6xl px-6">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="mx-auto max-w-2xl text-center section-header"
        >
          <h2 className="section-title text-h3 sm:text-h2">
            How we build this fast.
          </h2>
          <p className="section-lead mx-auto max-w-[54ch] text-balance">
            We pair senior engineering with AI-native workflows to cut the drag without compromising quality.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {phases.map((phase, index) => (
            <ProcessCard
              key={phase.index}
              phase={phase}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
