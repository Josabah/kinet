import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { primaryNavLinks } from '@/config/navigation';
import { CONTACT_DIRECT } from '@/config/contact';
import { useSectionNav } from '@/hooks/useSectionNav';
import { cn } from '@/lib/utils';

type HeaderMode = 'hero' | 'light' | 'dark';

const HOME_ROUTES = ['/', '/services', '/process', '/faq', '/contact'];
const SCROLL_SPY_SECTIONS: ReadonlyArray<{ id: string; to: string }> = [
  { id: 'services', to: '/services' },
  { id: 'process', to: '/process' },
  { id: 'projects', to: '/projects' },
  { id: 'faq', to: '/faq' },
  { id: 'writing', to: '/blogs' },
];

const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;
const PILL_SPRING = { type: 'spring', stiffness: 460, damping: 36, mass: 0.7 } as const;

function computeHeaderMode(isHomeRoute: boolean): HeaderMode {
  if (typeof window === 'undefined') return isHomeRoute ? 'hero' : 'light';
  if (!isHomeRoute) return 'light';

  const firstLight = document.getElementById('services');
  if (firstLight) {
    // Flip right as the rising light folio edge passes under the floating capsule.
    if (firstLight.getBoundingClientRect().top > 48) {
      return 'hero';
    }
  } else {
    const hero = document.getElementById('hero');
    if (hero) {
      if (hero.getBoundingClientRect().bottom > 84) {
        return 'hero';
      }
    } else if (window.scrollY < 320) {
      return 'hero';
    }
  }

  // Flip the floating rail back to dark glass when resting over dark bookend sections
  // so Contact's Cal.com button stays the sole filled orange button in the viewport.
  const contact = document.getElementById('contact');
  if (contact) {
    const rect = contact.getBoundingClientRect();
    if (rect.top <= 48 && rect.bottom >= 24) {
      return 'dark';
    }
  }

  const footer = document.querySelector('footer');
  if (footer) {
    const rect = footer.getBoundingClientRect();
    if (rect.top <= 48) {
      return 'dark';
    }
  }

  return 'light';
}

function computeActiveHomeSection(): string | null {
  if (typeof window === 'undefined') return null;

  const probeY = Math.min(200, Math.round(window.innerHeight * 0.28));

  const firstLight = document.getElementById('services');
  if (firstLight && firstLight.getBoundingClientRect().top > probeY) {
    return null;
  }

  const contact = document.getElementById('contact');
  if (contact && contact.getBoundingClientRect().top <= probeY) {
    return null;
  }

  for (const section of SCROLL_SPY_SECTIONS) {
    const el = document.getElementById(section.id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= probeY && rect.bottom > probeY) {
      return section.to;
    }
  }

  return null;
}

const Header = () => {
  const { pathname } = useLocation();
  const isHomeRoute = HOME_ROUTES.includes(pathname);
  const prefersReducedMotion = useReducedMotion();

  const [mode, setMode] = useState<HeaderMode>(() => (isHomeRoute ? 'hero' : 'light'));
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [hoveredTo, setHoveredTo] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 34,
    restDelta: 0.001,
  });

  useLayoutEffect(() => {
    setMode(computeHeaderMode(isHomeRoute));
    setIsScrolled(typeof window !== 'undefined' ? window.scrollY > 16 : false);
    if (isHomeRoute) {
      setActiveSection(computeActiveHomeSection());
    } else {
      setActiveSection(null);
    }
  }, [isHomeRoute, pathname]);

  useEffect(() => {
    let rafId = 0;

    const syncState = () => {
      rafId = 0;
      setMode(computeHeaderMode(isHomeRoute));
      setIsScrolled(window.scrollY > 16);
      if (isHomeRoute) {
        setActiveSection(computeActiveHomeSection());
      }
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncState);
    };

    scheduleSync();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [isHomeRoute, pathname]);

  const getIsActive = (to: string): boolean => {
    if (isHomeRoute) {
      return activeSection === to;
    }
    if (to === '/projects') return pathname === '/projects' || pathname.startsWith('/projects/');
    if (to === '/blogs') return pathname === '/blogs' || pathname.startsWith('/blogs/');
    return pathname === to;
  };

  const activeTo = primaryNavLinks.find((link) => getIsActive(link.to))?.to ?? null;

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
    setHoveredTo(null);
  };

  const handleSectionNav = useSectionNav(handleLinkClick);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.dataset.mobileNav = 'open';

    const main = document.getElementById('main-content');
    const footer = document.querySelector('footer');
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      delete document.documentElement.dataset.mobileNav;
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen || !mobileNavRef.current) return;

    const node = mobileNavRef.current;
    const selector = 'a[href], button:not([disabled])';
    const focusables = () => Array.from(node.querySelectorAll<HTMLElement>(selector));

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const items = focusables();
    items[0]?.focus();

    node.addEventListener('keydown', handleTab);
    return () => {
      node.removeEventListener('keydown', handleTab);
    };
  }, [isMobileMenuOpen]);

  const effectiveMode: HeaderMode = isMobileMenuOpen ? 'hero' : mode;
  const isLight = effectiveMode === 'light';
  // Crystallize into the dark frosted capsule immediately on scroll so hero display text
  // never bleeds behind transparent nav links.
  const isFloating = !isMobileMenuOpen && (mode !== 'hero' || isScrolled);
  const showPrimaryCta = isLight;

  const focusOffsetClass = isLight
    ? 'focus-visible:ring-offset-[oklch(99.6%_0.003_90)]'
    : 'focus-visible:ring-offset-[#071124]';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#071124]"
      >
        Skip to content
      </a>

      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[60] pointer-events-none transition-[padding] duration-300 ease-out-quint',
          isFloating ? 'px-3 pt-2.5 sm:px-5 sm:pt-3' : 'px-0 pt-0',
        )}
      >
        <div
          className={cn(
            'pointer-events-auto relative mx-auto flex items-center justify-between gap-3 transition-[max-width,height,padding,background-color,box-shadow,border-radius] duration-300 ease-out-quint',
            isFloating
              ? 'max-w-[900px] h-[58px] pl-4 pr-2 sm:pl-5 sm:pr-2.5 rounded-2xl'
              : 'max-w-6xl h-[72px] sm:h-[76px] px-5 sm:px-6 rounded-none bg-transparent shadow-none',
            isFloating &&
              isLight &&
              'bg-[oklch(99.6%_0.003_90/0.92)] backdrop-blur-xl backdrop-saturate-150 shadow-[0_1px_2px_oklch(21%_0.034_263/0.06),0_14px_34px_-14px_oklch(21%_0.034_263/0.16),0_0_0_1px_oklch(21%_0.034_263/0.09),inset_0_1px_0_oklch(100%_0_0/0.95)]',
            isFloating &&
              !isLight &&
              'bg-[#071124]/[0.92] backdrop-blur-2xl backdrop-saturate-150 shadow-[0_2px_8px_rgba(3,8,18,0.34),0_18px_40px_-14px_rgba(3,8,18,0.58),0_0_0_1px_rgba(255,255,255,0.12),inset_0_1px_0_rgba(255,255,255,0.12)]',
          )}
        >
          {/* Logo lockup with dual-layer opacity cross-fade (zero mid-gray filter flash) */}
          <Link
            to="/"
            onClick={() => handleSectionNav('/')}
            aria-label="Kinet Solutions home"
            className={cn(
              'relative inline-flex shrink-0 items-center min-h-10 rounded-lg transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
              focusOffsetClass,
            )}
          >
            <img
              src="/kinet-logo-lockup.svg"
              alt="Kinet Solutions"
              className={cn(
                'block w-auto transition-[height,opacity] duration-300 ease-out-quint',
                isFloating ? 'h-[28px] sm:h-[30px]' : 'h-[32px] sm:h-[36px]',
                isLight ? 'opacity-100' : 'opacity-0',
              )}
            />
            <img
              src="/kinet-logo-lockup.svg"
              alt=""
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute left-0 w-auto brightness-0 invert transition-[height,opacity] duration-300 ease-out-quint',
                isFloating ? 'h-[28px] sm:h-[30px]' : 'h-[32px] sm:h-[36px]',
                isLight ? 'opacity-0' : 'opacity-100',
              )}
            />
          </Link>

          {/* Primary desktop nav with shared-element gliding hover & active registration mark */}
          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredTo(null)}
            className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center gap-0.5"
          >
            {primaryNavLinks.map((link) => {
              const isActive = activeTo === link.to;
              const isHovered = hoveredTo === link.to;

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => handleSectionNav(link.to)}
                  onMouseEnter={() => setHoveredTo(link.to)}
                  onFocus={() => setHoveredTo(link.to)}
                  onBlur={() => setHoveredTo(null)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative isolate inline-flex h-9 items-center justify-center rounded-xl px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-[color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                    focusOffsetClass,
                    isLight
                      ? isActive
                        ? 'text-heading'
                        : 'text-heading/65 hover:text-heading'
                      : isActive
                        ? 'text-[#F8F9FA]'
                        : 'text-white/70 hover:text-white',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="kinet-nav-active-pill"
                      transition={prefersReducedMotion ? { duration: 0 } : PILL_SPRING}
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-0 -z-20 rounded-xl transition-colors duration-300',
                        isLight ? 'bg-heading/[0.05]' : 'bg-white/[0.08]',
                      )}
                    />
                  )}

                  {isHovered && (
                    <motion.span
                      layoutId="kinet-nav-hover-pill"
                      transition={prefersReducedMotion ? { duration: 0 } : PILL_SPRING}
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-0 -z-10 rounded-xl transition-colors duration-200',
                        isLight ? 'bg-heading/[0.055]' : 'bg-white/[0.09]',
                      )}
                    />
                  )}

                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right action slot: crisp zero-shift CTA + mobile architectural menu morph */}
          <div className="flex shrink-0 items-center gap-2">
            {/* Desktop & scrolled-mobile compact CTA (1px border preserved in both states = zero shift) */}
            <Link
              to="/contact"
              onClick={() => handleSectionNav('/contact')}
              className={cn(
                'group relative items-center justify-center rounded-xl border font-semibold whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform,opacity] duration-200 ease-out-quint active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                focusOffsetClass,
                isFloating && !isMobileMenuOpen && mode !== 'hero'
                  ? 'inline-flex h-9 px-3.5 text-[13px] md:h-[38px] md:px-4 md:text-[13.5px]'
                  : 'hidden md:inline-flex h-[38px] px-4 text-[13.5px]',
                showPrimaryCta
                  ? 'border-transparent bg-primary text-white shadow-[0_1px_2px_rgba(7,17,36,0.18),0_6px_14px_-6px_rgba(7,17,36,0.28),inset_0_1px_0_rgba(255,255,255,0.24)] hover:bg-[rgb(var(--kinet-orange-hover))]'
                  : 'border-white/[0.16] bg-white/[0.07] text-[#F8F9FA] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] hover:border-white/[0.28] hover:bg-white/[0.12]',
              )}
            >
              <span className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
                <span
                  className={cn(
                    'block transition-transform duration-200 ease-out-quint',
                    !prefersReducedMotion && 'group-hover:-translate-y-full',
                  )}
                >
                  Book a call
                </span>
                {!prefersReducedMotion && (
                  <span
                    aria-hidden="true"
                    className="block absolute inset-x-0 top-full transition-transform duration-200 ease-out-quint group-hover:-translate-y-full"
                  >
                    Book a call
                  </span>
                )}
              </span>
            </Link>

            {/* Mobile 2-line architectural hamburger morph */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className={cn(
                'md:hidden relative inline-flex h-10 w-10 items-center justify-center rounded-xl transition-[background-color,transform] duration-150 ease-out active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
                focusOffsetClass,
                isLight
                  ? 'hover:bg-heading/[0.06]'
                  : 'hover:bg-white/[0.09]',
              )}
            >
              <span className="sr-only">{isMobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
              <span
                aria-hidden="true"
                className={cn(
                  'absolute h-[1.5px] w-[18px] rounded-full transition-[transform,background-color] duration-300 ease-out-quint',
                  isLight ? 'bg-heading' : 'bg-[#F8F9FA]',
                  isMobileMenuOpen ? 'translate-y-0 rotate-45' : '-translate-y-[3.5px] rotate-0',
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute h-[1.5px] w-[18px] rounded-full transition-[transform,background-color] duration-300 ease-out-quint',
                  isLight ? 'bg-heading' : 'bg-[#F8F9FA]',
                  isMobileMenuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[3.5px] rotate-0',
                )}
              />
            </button>
          </div>

          {/* Embedded journey / reading progress hairline tucked safely inside the rounded rail */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] overflow-hidden rounded-full transition-opacity duration-300',
              isFloating ? 'opacity-100' : 'opacity-0',
            )}
          >
            <motion.div
              className={cn(
                'h-full w-full origin-left transition-colors duration-300',
                isLight ? 'bg-primary/75' : 'bg-[#FF6E26]/80',
              )}
              style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
            />
          </div>
        </div>
      </header>

      {/* Editorial full-viewport mobile drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileNavRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.34, ease: EASE_OUT_QUINT }}
            className="ink-grain navy-atmosphere fixed inset-0 z-50 md:hidden flex flex-col pt-24 pb-8 px-5 overflow-y-auto"
          >
            <nav
              aria-label="Mobile primary"
              className="flex flex-col border-t border-white/[0.10] mt-2"
            >
              {primaryNavLinks.map((link, index) => {
                const isActive = getIsActive(link.to);
                return (
                  <motion.div
                    key={link.label}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.32,
                      delay: prefersReducedMotion ? 0 : 0.06 + index * 0.04,
                      ease: EASE_OUT_QUINT,
                    }}
                    className="border-b border-white/[0.08]"
                  >
                    <Link
                      to={link.to}
                      onClick={() => handleSectionNav(link.to)}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'group relative flex w-full min-h-[64px] items-center justify-between py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset rounded-sm',
                        isActive ? 'text-white' : 'text-white/75 hover:text-white',
                      )}
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            'font-mono text-xs font-medium tabular-nums transition-colors',
                            isActive ? 'text-[#FF6E26]' : 'text-white/35',
                          )}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-display text-[2rem] leading-[1.15] font-bold tracking-[-0.025em] transition-transform duration-200 ease-out-quint group-hover:translate-x-1">
                          {link.label}
                        </span>
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-[2px] w-4 rounded-full bg-[#FF6E26]"
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: EASE_OUT_QUINT,
              }}
              className="mt-auto pt-10 flex flex-col gap-5"
            >
              <Link
                to="/contact"
                onClick={() => handleSectionNav('/contact')}
                className="btn-primary w-full min-h-[52px] text-body focus-visible:ring-offset-[#071124]"
              >
                Book a call
              </Link>

              <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4 text-xs text-slate-400">
                <a
                  href={`mailto:${CONTACT_DIRECT.email}`}
                  className="hover:text-white transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  {CONTACT_DIRECT.email}
                </a>
                <span className="font-mono shrink-0 text-white/40">Concept → launch</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
