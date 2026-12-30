import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { primaryNavLinks } from '@/config/navigation';
import { useSectionNav } from '@/hooks/useSectionNav';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  const navLinks = primaryNavLinks;

  const isActiveRoute = (to: string) => {
    if (to === '/projects') return pathname === '/projects' || pathname.startsWith('/projects/');
    if (to === '/blogs') return pathname === '/blogs' || pathname.startsWith('/blogs/');
    return pathname === to;
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSectionNav = useSectionNav(handleLinkClick);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const main = document.getElementById('main-content');
    main?.setAttribute('inert', '');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute('inert');
      document.removeEventListener('keydown', onKeyDown);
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

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-xl focus:bg-heading focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Skip to content
      </a>

      <header className="fixed top-0 left-0 right-0 h-16 bg-background/90 backdrop-blur-md border-b border-heading/[0.08] z-50">
        <div className="container mx-auto px-6 h-full max-w-6xl">
          <div className="grid h-full grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <Link
              to="/"
              onClick={() => handleSectionNav('/')}
              className="justify-self-start min-h-11 flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <img
                src="/kinet-logo-lockup.svg"
                alt="Kinet Solutions"
                className="h-9 sm:h-10 w-auto"
              />
            </Link>

            <nav
              className="hidden md:flex items-center justify-center gap-5 lg:gap-7 justify-self-center"
              aria-label="Primary"
            >
              {navLinks.map((link) => {
                const active = isActiveRoute(link.to);
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => handleSectionNav(link.to)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative text-sm font-medium whitespace-nowrap py-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm',
                      active ? 'text-heading' : 'text-muted-foreground hover:text-heading',
                    )}
                  >
                    {link.label}
                    {active && (
                      <span
                        className="absolute inset-x-0 -bottom-[1.15rem] h-[2px] rounded-full bg-heading"
                        aria-hidden
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="justify-self-end flex items-center shrink-0 md:col-start-3">
              <Link
                to="/contact"
                onClick={() => handleSectionNav('/contact')}
                className="btn-primary hidden md:inline-flex min-h-10 px-4 text-sm whitespace-nowrap"
              >
                Contact us
              </Link>

              <button
                ref={menuButtonRef}
                type="button"
                className="md:hidden text-heading min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl transition-transform duration-150 active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.75} aria-hidden />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileNavRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-16 bg-background z-40 md:hidden flex flex-col border-t border-heading/[0.08]"
          >
            <nav
              className="flex flex-col items-center justify-center flex-1 gap-3 px-6 pb-8"
              aria-label="Mobile primary"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    to={link.to}
                    onClick={() => handleSectionNav(link.to)}
                    aria-current={isActiveRoute(link.to) ? 'page' : undefined}
                    className={cn(
                      'text-h4 font-display font-semibold transition-colors min-h-12 min-w-[min(100%,260px)] flex items-center justify-center px-4',
                      isActiveRoute(link.to) ? 'text-heading underline decoration-heading/30 underline-offset-8' : 'text-heading hover:text-heading/70',
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: navLinks.length * 0.03, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8"
              >
                <Link
                  to="/contact"
                  onClick={() => handleSectionNav('/contact')}
                  className="btn-primary text-body px-8"
                >
                  Contact us
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
