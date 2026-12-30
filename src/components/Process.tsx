import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

type Step = {
  number: string;
  title: string;
  description: string;
  deliverable: string;
};

const steps: Step[] = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Every product starts with clarity. We take the time to understand your business, users, and constraints before proposing solutions.',
    deliverable: 'Shared brief & success criteria',
  },
  {
    number: '02',
    title: 'Shape',
    description:
      'Together, we define scope, sequence priorities, and settle the technical choices that will support growth after launch.',
    deliverable: 'Scope, architecture & milestone plan',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'We work through flows, hierarchy, and real edge-case states early so engineering begins with conviction instead of guesswork.',
    deliverable: 'Interactive prototype & UI system',
  },
  {
    number: '04',
    title: 'Engineer',
    description:
      "We build with maintainability, speed, and security in mind. Every decision is made for the product you'll still be running years from now.",
    deliverable: 'Production codebase & staging builds',
  },
  {
    number: '05',
    title: 'Refine',
    description:
      'Quality is not bolted on at the end. Every release is tested across desktop, mobile, and non-ideal states before it reaches users.',
    deliverable: 'QA pass, performance & polish review',
  },
  {
    number: '06',
    title: 'Launch & partner',
    description:
      'Release day is not the finish line. We stay available to support your team, respond to real usage, and ship what comes next.',
    deliverable: 'Deployment, handover & ongoing support',
  },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <section id="process" className="section-padding relative bg-background scroll-mt-16">
      <div ref={ref} className="container mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16 xl:gap-20">
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.28, ease: easeOutQuint }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <h2 className="section-title text-h3 sm:text-h2">How we work</h2>
            <p className="text-body font-medium text-heading sm:text-lead">
              Thoughtful by design. Reliable by engineering.
            </p>
            <p className="mt-3 section-lead max-w-[38ch]">
              Every product is different, but the discipline stays the same from first call through release.
            </p>
          </motion.header>

          <ol className="m-0 list-none p-0 divide-y divide-heading/[0.10] border-y border-heading/[0.10]">
            {steps.map((step, index) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 8 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.26,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: easeOutQuint,
                }}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-6 sm:py-7"
              >
                <span className="font-mono text-sm font-medium text-muted-foreground tabular-nums pt-1">
                  {step.number}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-display text-h5 font-bold text-heading">
                      {step.title}
                    </h3>
                    <span className="text-xs font-medium text-muted-foreground shrink-0">
                      {step.deliverable}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[54ch] text-body text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
