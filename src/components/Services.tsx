import { useCallback, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { TechPillRow, TechStackRow } from '@/components/capabilityTechIcons';
import { useAutoAdvanceTabs } from '@/hooks/useAutoAdvanceTabs';
import { cn } from '@/lib/utils';

type Service = {
  id: string;
  label: string;
  title: string;
  description: string;
  proof: string;
  technologies: string[];
  pillTechnologies?: string[];
  usePills?: boolean;
  visual: ReactNode;
};

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const PosterFrame = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => (
  <figure className="surface-card p-2.5 w-full">
    <div className="surface-card-inner overflow-hidden bg-muted/40 aspect-[16/9]">
      <img
        src={src}
        alt={alt}
        className="block h-full w-full object-cover object-center"
        loading="lazy"
        decoding="async"
      />
    </div>
    <figcaption className="px-2 pt-3 pb-1 text-xs text-muted-foreground">
      {caption}
    </figcaption>
  </figure>
);

const MobileShowcaseFrame = () => (
  <figure className="surface-card p-2.5 w-full flex flex-col items-center">
    <div className="flex w-full items-center justify-center surface-card-inner bg-section-alt py-6 px-4">
      <div className="w-[190px] sm:w-[208px] rounded-[28px] bg-heading p-2 shadow-[0_18px_36px_-14px_rgba(16,24,40,0.35)]">
        <div className="aspect-[9/19] overflow-hidden rounded-[20px] bg-white">
          <img
            src="/projects/havanacademy/app-home.png"
            alt="Havan Academy Android app home screen captured on device"
            className="block h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
    <figcaption className="self-start px-2 pt-3 pb-1 text-xs text-muted-foreground">
      Havan Academy Android app (com.havan.app): courses, exams, and competitions
    </figcaption>
  </figure>
);

const services: Service[] = [
  {
    id: 'web',
    label: 'Web Apps',
    title: 'Web applications',
    description:
      'Customer-facing platforms, dashboards, and marketplaces built to stay fast and maintainable as traffic grows.',
    proof: 'Shipped across Havan Academy, FreshmanExam, UAT Model, Entrance Model, and Brije.',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'PostgreSQL',
      'MongoDB',
      'Cloudflare',
      'Vercel',
    ],
    visual: (
      <PosterFrame
        src="/projects/freshmanexam/hero.png"
        alt="FreshmanExam university directory and active math logic quiz runner"
        caption="FreshmanExam: 14,172+ exam questions across 43 universities, 8.35K organic clicks"
      />
    ),
  },
  {
    id: 'mobile',
    label: 'Mobile Apps',
    title: 'Mobile apps',
    description:
      'Offline-first Flutter and React Native apps built for intermittent mobile networks, crisp typography, and thumb-friendly flows.',
    proof: 'Live Android builds running for Havan Academy and Entrance Model.',
    technologies: ['Flutter', 'React Native', 'Firebase', 'Supabase', 'App Store', 'Google Play'],
    visual: <MobileShowcaseFrame />,
  },
  {
    id: 'backend',
    label: 'Backend',
    title: 'Backend systems',
    description:
      'APIs, auth, ledgers, payments, and admin portals your team can operate without calling a developer for every change.',
    proof: 'From PostgreSQL concurrency locks on AGA Holding to encrypted HLS edge streaming on Havan Academy.',
    technologies: [
      'Node.js',
      'FastAPI',
      'Go',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker',
      'REST',
      'CI/CD',
      'GraphQL',
      'Stripe',
    ],
    visual: (
      <PosterFrame
        src="/projects/agaholding/hero.png"
        alt="AGA Holding commissions and hub sales reports ledger"
        caption="AGA Holding: PostgreSQL advisory locks, immutable audit trails, and payout settlement"
      />
    ),
  },
  {
    id: 'ai',
    label: 'AI',
    title: 'AI & automation',
    description:
      'Practical AI wired into real workflows: retrieval, structured outputs, tool calling, and guardrails engineered for reliability.',
    proof: 'Every model call is typed, permission-scoped, and auditable.',
    technologies: [
      'Python',
      'FastAPI',
      'OpenAI',
      'Anthropic',
      'Gemini',
      'MCP',
      'LangGraph',
      'Redis',
    ],
    pillTechnologies: ['RAG', 'Vector Databases'],
    visual: (
      <PosterFrame
        src="/projects/services/ai-architecture.png"
        alt="Production AI architecture showing validated input, grounded context, model guardrails, verified actions, and observability rail"
        caption="Production AI pipeline: schema validation, scoped RAG, fallbacks, and audit logs"
      />
    ),
  },
  {
    id: 'design',
    label: 'Product Design',
    title: 'Product design',
    description:
      'Hierarchy, interactive prototypes, and reusable UI systems worked out across desktop, mobile, and edge states before code ships.',
    proof: 'Restrained palettes, sharp typography, and real content driving layout.',
    technologies: ['UXUI', 'Wireframes', 'Prototypes', 'Design Systems', 'Accessibility'],
    usePills: true,
    visual: (
      <PosterFrame
        src="/projects/povet/masonry.png"
        alt="POV.ET editorial photography archive designed by Kinet"
        caption="POV.ET: editorial masonry layout, quiet metadata, and contributor discovery"
      />
    ),
  },
];

const SERVICE_IDS = services.map((service) => service.id);
const SERVICE_TAB_INTERVAL_MS = 5000;

const Services = () => {
  const ref = useRef(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const isSectionVisible = useInView(ref, { amount: 0.15 });
  const [activeId, setActiveId] = useState(services[0].id);

  const handleAutoChange = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const { isProgressActive, markInteracted, pauseProps } = useAutoAdvanceTabs({
    items: SERVICE_IDS,
    activeId,
    onChange: handleAutoChange,
    intervalMs: SERVICE_TAB_INTERVAL_MS,
    isInView: isSectionVisible,
  });

  const activeIndex = Math.max(
    0,
    services.findIndex((service) => service.id === activeId),
  );
  const active = services[activeIndex];

  const handleTabSelect = (id: string) => {
    markInteracted();
    setActiveId(id);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    markInteracted();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + services.length) % services.length;
    const nextService = services[nextIndex];
    setActiveId(nextService.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="services"
      className="section-padding relative bg-section-alt border-y border-heading/[0.06] scroll-mt-16"
    >
      <div ref={ref} className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="max-w-prose mx-auto text-center section-header"
        >
          <h2 className="section-title text-h3 sm:text-h2">
            Built on modern foundations
          </h2>
          <p className="section-lead mx-auto">
            The right technology matters. Choosing it well matters even more.
          </p>
        </motion.header>

        <div className="mb-10 md:mb-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Services"
            {...pauseProps}
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl bg-background p-1.5 ring-1 ring-inset ring-heading/[0.08]"
          >
            {services.map((service, index) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  id={`service-tab-${service.id}`}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`service-panel-${service.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleTabSelect(service.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={cn(
                    'relative isolate inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    isActive ? 'text-heading' : 'text-muted-foreground hover:text-heading',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-tab-active-pill"
                      transition={{ duration: 0.22, ease: easeOutQuint }}
                      className="absolute inset-0 -z-10 overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(16,24,40,0.06),0_0_0_1px_rgba(16,24,40,0.08)]"
                    >
                      {isProgressActive && (
                        <motion.span
                          key={`${service.id}-progress`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SERVICE_TAB_INTERVAL_MS / 1000, ease: 'linear' }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-heading"
                          aria-hidden
                        />
                      )}
                    </motion.span>
                  )}
                  {service.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:items-center md:gap-12 lg:gap-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.id}-visual`}
              initial={{ opacity: 0, y: 6, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.99 }}
              transition={{ duration: 0.2, ease: easeOutQuint }}
              className="order-1 md:order-2 min-w-0"
            >
              {active.visual}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: easeOutQuint }}
              id={`service-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`service-tab-${active.id}`}
              className="order-2 md:order-1 min-w-0 text-left"
            >
              <h3 className="text-h4 sm:text-h3 font-display font-bold text-heading">
                {active.title}
              </h3>

              <p className="mt-4 text-body text-muted-foreground max-w-[46ch] leading-relaxed">
                {active.description}
              </p>

              <p className="mt-3 text-sm text-heading/70 max-w-[46ch]">
                {active.proof}
              </p>

              <div className="mt-8">
                {active.usePills ? (
                  <TechPillRow items={active.technologies} className="justify-start" />
                ) : (
                  <TechStackRow
                    technologies={active.technologies}
                    pills={active.pillTechnologies ?? []}
                    className="justify-start"
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Services;
