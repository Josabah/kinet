import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { siTelegram } from 'simple-icons';
import { footerNavLinks } from '@/config/navigation';
import { useSectionNav } from '@/hooks/useSectionNav';

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path
      fill="currentColor"
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

const TelegramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d={siTelegram.path} />
  </svg>
);

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/kinet-solutions',
    Icon: LinkedInIcon,
  },
  {
    label: 'Telegram',
    href: 'https://t.me/kinet_solutions',
    Icon: TelegramIcon,
  },
] as const;

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const handleSectionNav = useSectionNav();
  const lineRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !lineRef.current || !beamRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = lineRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    beamRef.current.style.setProperty('--fx', `${x}px`);
    beamRef.current.style.opacity = '1';
  };

  const handlePointerLeave = () => {
    if (beamRef.current) beamRef.current.style.opacity = '0';
  };

  return (
    <footer
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="ink-grain bg-[#071124] pt-4 pb-12 sm:pt-6 sm:pb-14"
    >
      <div className="container mx-auto max-w-6xl px-6">
        <div
          ref={lineRef}
          aria-hidden="true"
          className="relative h-px w-full overflow-hidden bg-gradient-to-r from-transparent via-white/[0.10] to-transparent"
        >
          <div
            ref={beamRef}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out"
            style={{
              background:
                'radial-gradient(280px 8px at var(--fx, 50%) 50%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 110, 38, 0.42) 34%, rgba(37, 99, 235, 0.22) 66%, transparent 100%)',
            }}
          />
        </div>

        <div className="flex flex-col items-center gap-8 pt-10 text-center md:flex-row md:items-center md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Link
              to="/"
              onClick={() => handleSectionNav('/')}
              className="inline-flex min-h-12 items-center rounded-md opacity-95 transition-opacity duration-150 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <img
                src="/kinet-logo-lockup.svg"
                alt="Kinet Solutions"
                className="h-11 w-auto brightness-0 invert sm:h-12"
              />
            </Link>
            <p className="text-sm text-white/60">
              Reliable web &amp; mobile apps for serious founders.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:gap-x-7 md:justify-end"
          >
            {footerNavLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => handleSectionNav(link.to)}
                className="inline-flex min-h-11 items-center rounded-sm px-0.5 text-sm text-white/70 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col-reverse items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50 tabular-nums">
            © {currentYear} Kinet Solutions
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-white/[0.05] px-4 text-sm font-medium text-white/80 ring-1 ring-inset ring-white/[0.10] transition-colors duration-150 hover:bg-white/[0.10] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
