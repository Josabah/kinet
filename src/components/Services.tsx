import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { TechStackRow } from '@/components/capabilityTechIcons';
import { cn } from '@/lib/utils';

type Service = {
  id: string;
  label: string;
  title: string;
  description: string;
  proof: string;
  technologies: string[];
  visual: ReactNode;
};

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

/** Unified native 16:9 dark-studio plate so every capability shares one calm visual language */
const StudioImagePlate = ({ src, alt }: { src: string; alt: string }) => (
  <div className="relative overflow-hidden rounded-[20px] bg-[#081329] aspect-[16/9] shadow-[0_24px_48px_-20px_rgba(7,17,36,0.34),0_0_0_1px_rgba(7,17,36,0.08),inset_0_1px_0_rgba(255,255,255,0.08)]">
    <img
      src={src}
      alt={alt}
      className="block h-full w-full object-cover object-center"
      loading="lazy"
      decoding="async"
    />
  </div>
);

/** Flagship 3-phone Midnight Navy gallery plate (default opening artifact) */
const MobilePlate = () => (
  <div
    className="relative flex w-full items-center justify-center overflow-hidden rounded-[20px] aspect-[16/9] px-4 py-4 shadow-[0_24px_48px_-20px_rgba(7,17,36,0.40),0_0_0_1px_rgba(7,17,36,0.10),inset_0_1px_0_rgba(255,255,255,0.10)]"
    style={{
      backgroundColor: '#081329',
      backgroundImage:
        'radial-gradient(ellipse 68% 62% at 24% 18%, rgba(37, 99, 235, 0.34) 0%, transparent 72%), radial-gradient(ellipse 58% 54% at 84% 88%, rgba(255, 90, 0, 0.22) 0%, transparent 74%)',
    }}
  >
    {/* Left flanking phone: Entrance Model */}
    <div className="relative z-10 -mr-5 sm:-mr-7 h-[76%] aspect-[9/19] -rotate-[4deg] translate-y-2 rounded-[20px] bg-[#0B1120] p-[4px] shadow-[0_20px_36px_-14px_rgba(2,6,16,0.75)] ring-1 ring-white/[0.14] opacity-90">
      <div className="h-full w-full overflow-hidden rounded-[16px] bg-white">
        <img
          src="/projects/entrancemodel/app-home.png"
          alt="Entrance Model Android app home screen"
          className="block h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>

    {/* Center hero phone: Havan Academy Home */}
    <div className="relative z-20 h-[90%] aspect-[9/19] rounded-[24px] bg-[#0B1120] p-[5px] shadow-[0_26px_48px_-14px_rgba(2,6,16,0.9)] ring-1 ring-white/[0.22]">
      <div className="h-full w-full overflow-hidden rounded-[19px] bg-white">
        <img
          src="/projects/havanacademy/app-home.png"
          alt="Havan Academy Android app home screen captured on device"
          className="block h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>

    {/* Right flanking phone: Havan Academy Explore */}
    <div className="relative z-10 -ml-5 sm:-ml-7 h-[76%] aspect-[9/19] rotate-[4deg] translate-y-2 rounded-[20px] bg-[#0B1120] p-[4px] shadow-[0_20px_36px_-14px_rgba(2,6,16,0.75)] ring-1 ring-white/[0.14] opacity-90">
      <div className="h-full w-full overflow-hidden rounded-[16px] bg-white">
        <img
          src="/projects/havanacademy/app-explore.png"
          alt="Havan Academy Android app explore screen"
          className="block h-full w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </div>
);

/**
 * Precision tactile icon badges crafted for each parallel engagement mode.
 * Unified on Scaling's cool Cobalt porcelain well & Kinet three-tone palette.
 */
const ICON_WELL_CLASS =
  'relative flex h-12 w-12 items-center justify-center rounded-[13px] bg-gradient-to-br from-[#F1F5FC] to-[#FAF9F5] shadow-[0_1px_2px_rgba(16,24,40,0.05),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-inset ring-[#1D4E9E]/[0.14] transition-[box-shadow,transform] duration-300 ease-out-quint group-hover:ring-[#1D4E9E]/[0.28] group-hover:shadow-[0_4px_12px_-4px_rgba(29,78,158,0.16),inset_0_1px_0_rgba(255,255,255,1)]';

const LaunchingMotif = () => (
  <div aria-hidden="true" className={ICON_WELL_CLASS}>
    <svg viewBox="0 0 32 32" className="h-7 w-7 overflow-visible" fill="none">
      <path d="M5 25.5H27" stroke="rgba(16,24,40,0.14)" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7.5 24V25.5M15.5 24.5V25.5" stroke="rgba(16,24,40,0.18)" strokeWidth="1.05" strokeLinecap="round" />

      <path
        d="M7.5 25.5C10.5 16.5 16.5 10.5 24.5 7.5"
        stroke="#1D4E9E"
        strokeOpacity="0.42"
        strokeWidth="1.2"
        strokeDasharray="2.2 2.8"
        strokeLinecap="round"
        className="transition-[stroke-opacity] duration-300 ease-out-quint group-hover:[stroke-opacity:0.62]"
      />

      <circle
        cx="24.5"
        cy="7.5"
        r="2.4"
        fill="none"
        stroke="#1D4E9E"
        strokeOpacity="0.48"
        strokeWidth="1.15"
        className="transition-[stroke-opacity] duration-300 ease-out-quint group-hover:[stroke-opacity:0.25]"
      />

      <path
        d="M7.5 25.5C10.5 16.5 16.5 10.5 24.5 7.5"
        stroke="#FF5A00"
        strokeWidth="1.7"
        strokeLinecap="round"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset="1"
        className="transition-[stroke-dashoffset] duration-700 ease-out-quint group-hover:[stroke-dashoffset:0]"
      />

      <g
        style={{
          offsetPath: 'path("M7.5 25.5C10.5 16.5 16.5 10.5 24.5 7.5")',
          offsetRotate: '0deg',
        }}
        className="[offset-distance:0%] transition-[offset-distance] duration-700 ease-out-quint group-hover:[offset-distance:100%]"
      >
        <circle
          cx="0"
          cy="0"
          r="5"
          fill="#FF5A00"
          fillOpacity="0"
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          className="scale-50 transition-[transform,fill-opacity] duration-700 ease-out-quint group-hover:scale-100 group-hover:[fill-opacity:0.16]"
        />
        <circle cx="0" cy="0" r="2.6" fill="#FF5A00" />
        <circle cx="-0.7" cy="-0.7" r="0.7" fill="#FFFFFF" fillOpacity="0.65" />
      </g>
    </svg>
  </div>
);

const ScalingMotif = () => (
  <div aria-hidden="true" className={ICON_WELL_CLASS}>
    <svg viewBox="0 0 32 32" className="h-7 w-7 overflow-visible" fill="none">
      <path d="M4.5 25.5H27.5" stroke="rgba(16,24,40,0.14)" strokeWidth="1.2" strokeLinecap="round" />

      <path
        d="M8.5 19.5C12.5 18.2 14.5 16.5 16 14C18 10.6 20.5 8.5 23.5 6.8"
        stroke="#1D4E9E"
        strokeOpacity="0.28"
        strokeWidth="1.15"
        strokeDasharray="2 2.4"
        strokeLinecap="round"
        className="transition-[transform,stroke-opacity] duration-500 ease-out-quint group-hover:-translate-y-[1px] group-hover:[stroke-opacity:0.55]"
      />

      <g
        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
        className="transition-transform duration-300 ease-out-quint group-hover:scale-y-[1.14]"
      >
        <rect x="6" y="19.5" width="5" height="5.5" rx="1.6" fill="#101828" fillOpacity="0.16" />
      </g>

      <g
        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
        className="transition-transform duration-300 delay-75 ease-out-quint group-hover:scale-y-[1.14]"
      >
        <rect x="13.5" y="13.5" width="5" height="11.5" rx="1.6" fill="#1D4E9E" fillOpacity="0.72" />
        <path d="M14.8 14.6H17.2" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.8" strokeLinecap="round" />
      </g>

      <g
        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
        className="transition-transform duration-300 delay-150 ease-out-quint group-hover:scale-y-[1.14]"
      >
        <rect x="21" y="7" width="5" height="18" rx="1.6" fill="#FF5A00" />
        <path d="M22.3 8.2H24.7" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
      </g>
    </svg>
  </div>
);

const RebuildingMotif = () => (
  <div aria-hidden="true" className={ICON_WELL_CLASS}>
    <svg viewBox="0 0 32 32" className="h-7 w-7 overflow-visible" fill="none">
      <rect
        x="6.5"
        y="6.5"
        width="19"
        height="19"
        rx="4"
        stroke="rgba(16,24,40,0.10)"
        strokeWidth="1"
        strokeDasharray="2 2.5"
        className="transition-colors duration-300 group-hover:stroke-heading/20"
      />

      <rect x="7.5" y="7.5" width="7.5" height="7.5" rx="2" fill="#101828" fillOpacity="0.14" />
      <rect x="7.5" y="17" width="7.5" height="7.5" rx="2" fill="#1D4E9E" fillOpacity="0.62" />
      <rect x="17" y="17" width="7.5" height="7.5" rx="2" fill="#101828" fillOpacity="0.22" />

      <g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        className="translate-x-[2.6px] -translate-y-[2.2px] rotate-[12deg] transition-transform duration-500 ease-out-quint group-hover:translate-x-0 group-hover:translate-y-0 group-hover:rotate-0"
      >
        <rect x="17" y="7.5" width="7.5" height="7.5" rx="2" fill="#FF5A00" />
        <path
          d="M19 8.7H22.5"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>

      <path
        d="M16 14.3V17.7M14.3 16H17.7"
        stroke="#101828"
        strokeOpacity="0"
        strokeWidth="1.1"
        strokeLinecap="round"
        className="transition-[stroke-opacity] duration-300 delay-150 group-hover:[stroke-opacity:0.42]"
      />
    </svg>
  </div>
);

// Leads with Mobile Apps (the flagship 3-phone Midnight Navy gallery plate)
const services: Service[] = [
  {
    id: 'mobile',
    label: 'Mobile Apps',
    title: 'Mobile apps',
    description:
      'Offline-first Flutter and React Native apps built for intermittent mobile networks, crisp typography, and thumb-friendly flows.',
    proof: 'Live Android builds running for Havan Academy and Entrance Model.',
    technologies: ['Flutter', 'React Native', 'Firebase', 'Supabase', 'App Store', 'Google Play'],
    visual: <MobilePlate />,
  },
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
      <StudioImagePlate
        src="/projects/freshmanexam/hero.png"
        alt="FreshmanExam university directory and active math logic quiz runner"
      />
    ),
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    title: 'Backend & APIs',
    description:
      'APIs, auth, ledgers, payments, and admin portals your team can operate without calling a developer for every change.',
    proof:
      'From PostgreSQL concurrency locks on AGA Holding to encrypted HLS edge streaming on Havan Academy.',
    technologies: [
      'Node.js',
      'FastAPI',
      'Go',
      'PostgreSQL',
      'MongoDB',
      'Docker',
      'REST',
      'CI/CD',
      'GraphQL',
      'Stripe',
    ],
    visual: (
      <StudioImagePlate
        src="/projects/agaholding/hero.png"
        alt="AGA Holding commissions and hub sales reports ledger"
      />
    ),
  },
  {
    id: 'ai',
    label: 'AI Infrastructure',
    title: 'AI Infrastructure',
    description:
      'Practical AI wired into real workflows: retrieval, structured outputs, tool calling, and guardrails engineered for reliability.',
    proof: 'Every model call is typed, permission-scoped, and auditable.',
    technologies: ['Python', 'FastAPI', 'OpenAI', 'Anthropic'],
    visual: (
      <StudioImagePlate
        src="/projects/services/ai-architecture.png"
        alt="Production AI architecture showing validated input, grounded context, model guardrails, verified actions, and observability rail"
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
    technologies: [],
    visual: (
      <StudioImagePlate
        src="/projects/povet/hero.png"
        alt="POV.ET editorial photography archive designed across desktop and mobile"
      />
    ),
  },
];

const bestWorkModes = [
  {
    title: 'Launching',
    description:
      'Taking a new venture from concept to a market-ready web or mobile app in weeks instead of months.',
    motif: <LaunchingMotif />,
  },
  {
    title: 'Scaling',
    description:
      'Turning an existing service or manual operation into a scalable digital product.',
    motif: <ScalingMotif />,
  },
  {
    title: 'Rebuilding',
    description:
      'Replacing clunky, fragile software that is frustrating your customers and slowing you down.',
    motif: <RebuildingMotif />,
  },
] as const;

const StageCard = ({
  mode,
  delay,
  isInView,
}: {
  mode: (typeof bestWorkModes)[number];
  delay: number;
  isInView: boolean;
}) => {
  const sheenRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !sheenRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    sheenRef.current.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    sheenRef.current.style.setProperty('--sy', `${e.clientY - rect.top}px`);
    sheenRef.current.style.opacity = '1';
  };

  const handlePointerLeave = () => {
    if (sheenRef.current) sheenRef.current.style.opacity = '0';
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.32, delay, ease: easeOutQuint }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="surface-card group relative flex flex-col overflow-hidden p-6 sm:p-7 text-left hover:-translate-y-1"
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(240px circle at var(--sx, 50%) var(--sy, 30%), rgba(255, 90, 0, 0.075) 0%, rgba(37, 99, 235, 0.035) 45%, transparent 74%)',
        }}
      />

      <div className="relative z-10">{mode.motif}</div>

      <h3 className="relative z-10 mt-6 font-display text-h5 font-bold text-heading tracking-[-0.015em]">
        {mode.title}
      </h3>
      <p className="relative z-10 mt-2.5 text-sm sm:text-body text-muted-foreground leading-relaxed">
        {mode.description}
      </p>
    </motion.article>
  );
};

const Services = () => {
  const ref = useRef(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  const [activeId, setActiveId] = useState(services[0].id);
  const [expandedId, setExpandedId] = useState<string | null>(services[0].id);

  const activeIndex = Math.max(
    0,
    services.findIndex((service) => service.id === activeId),
  );
  const active = services[activeIndex];

  const handleSelect = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    setActiveId(id);
    setExpandedId(id);
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (
      event.key !== 'ArrowDown' &&
      event.key !== 'ArrowUp' &&
      event.key !== 'ArrowRight' &&
      event.key !== 'ArrowLeft'
    ) {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + services.length) % services.length;
    const nextId = services[nextIndex].id;
    setActiveId(nextId);
    setExpandedId(nextId);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="services"
      className="section-padding relative z-30 -mt-7 sm:-mt-10 rounded-[28px] sm:rounded-[40px] bg-section-alt shadow-[0_-24px_60px_-24px_rgba(3,8,18,0.48),0_20px_50px_-26px_rgba(16,24,40,0.16)] scroll-mt-16"
    >
      <div ref={ref} className="container mx-auto px-6 relative z-10 max-w-6xl">
        {/* Upper Act: Centered header + 3 calm stage cards */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3, ease: easeOutQuint }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-h3 sm:text-[2.75rem] font-bold tracking-[-0.028em] leading-[1.08] text-heading text-balance">
            Built for how founders actually operate
          </h2>
          <p className="mt-4 text-body text-muted-foreground leading-relaxed max-w-[56ch] mx-auto text-balance">
            Every screen and feature is built to serve a business outcome, guided by our marketing and product development background.
          </p>
        </motion.header>

        <div className="mt-11 md:mt-14 mb-16 md:mb-24 grid gap-4 md:grid-cols-3 md:gap-5">
          {bestWorkModes.map((mode, idx) => (
            <StageCard
              key={mode.title}
              mode={mode}
              delay={0.05 + idx * 0.06}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Lower Act: Quiet, decluttered capability showcase (leads with Mobile Apps) */}
        <div>
          <p className="mb-5 text-center lg:text-left font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            WHAT WE BUILD
          </p>

          {/* Small screens (< lg): cohesive self-contained cards keeping image, copy, and logos together */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
            {services.map((service, index) => (
              <motion.article
                key={`${service.id}-card`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.3,
                  delay: prefersReducedMotion ? 0 : 0.04 + index * 0.04,
                  ease: easeOutQuint,
                }}
                className={cn(
                  'surface-card flex flex-col p-3 text-left',
                  index === 0 && 'sm:col-span-2',
                )}
              >
                {/* Concentric 12px inner radius matches 24px card - 12px padding */}
                <div className="overflow-hidden rounded-[12px] [&>div]:rounded-[12px] [&>div]:shadow-none">
                  {service.visual}
                </div>

                <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2.5">
                  <h3 className="font-display text-h5 font-bold tracking-[-0.015em] leading-snug text-heading">
                    {service.label}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <p className="mt-2.5 text-xs text-heading/65 leading-relaxed">
                    {service.proof}
                  </p>

                  {service.technologies.length > 0 && (
                    <div className="mt-auto pt-4">
                      <TechStackRow
                        technologies={service.technologies}
                        monochrome
                        className="justify-start"
                      />
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Desktop (lg+): approved calm collapsible vertical ledger + single dark-studio frame */}
          <div className="hidden lg:grid lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:items-center lg:gap-14 xl:gap-16">
            {/* Single calm gallery frame */}
            <div className="order-2 min-w-0">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={active.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.24, ease: easeOutQuint }}
                  className="min-w-0"
                >
                  {active.visual}
                  <figcaption className="mt-4 text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
                    {active.proof}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Calm collapsible capability index with monochrome-at-rest tech icons */}
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Services"
              className="order-1 border-t border-heading/[0.10]"
            >
              {services.map((service, index) => {
                const isActive = service.id === activeId;
                const isExpanded = service.id === expandedId;
                return (
                  <div
                    key={service.id}
                    className={cn(
                      'border-b transition-colors duration-200',
                      isActive ? 'border-heading/[0.20]' : 'border-heading/[0.09]',
                    )}
                  >
                    <button
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      id={`service-tab-${service.id}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-expanded={isExpanded}
                      aria-controls={`service-panel-${service.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => handleSelect(service.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className="group flex w-full items-center justify-between gap-4 py-[1.125rem] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset rounded-sm"
                    >
                      <span
                        className={cn(
                          'font-display text-h5 sm:text-[1.625rem] font-bold tracking-[-0.02em] leading-tight transition-colors duration-200',
                          isActive ? 'text-heading' : 'text-heading/40 group-hover:text-heading/75',
                        )}
                      >
                        {service.label}
                      </span>

                      <span
                        aria-hidden="true"
                        className={cn(
                          'h-px w-4 shrink-0 transition-[transform,background-color] duration-200 ease-out-quint',
                          isActive
                            ? 'scale-x-100 bg-primary'
                            : 'scale-x-50 bg-heading/20 group-hover:scale-x-75 group-hover:bg-heading/40',
                        )}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={`service-panel-${service.id}`}
                          role="tabpanel"
                          aria-labelledby={`service-tab-${service.id}`}
                          initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: easeOutQuint }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">
                            <p className="sr-only">{service.title}</p>
                            <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-[44ch]">
                              {service.description}
                            </p>

                            {service.technologies.length > 0 && (
                              <div className="mt-4">
                                <TechStackRow
                                  technologies={service.technologies}
                                  monochrome
                                  className="justify-start"
                                />
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
