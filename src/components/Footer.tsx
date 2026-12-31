import { Link } from 'react-router-dom';
import { footerNavLinks, legalNavLinks } from '@/config/navigation';
import { useSectionNav } from '@/hooks/useSectionNav';

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/kinet-solutions' },
  { label: 'GitHub', href: 'https://github.com/josabah' },
  { label: 'X', href: 'https://x.com/yosefbabay' },
] as const;

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const handleSectionNav = useSectionNav();

  return (
    <footer className="ink-grain bg-[#071124] border-t border-white/10 py-14">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div className="flex flex-col items-center gap-2.5">
            <Link
              to="/"
              onClick={() => handleSectionNav('/')}
              className="min-h-14 inline-flex items-center opacity-95 hover:opacity-100 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-md"
            >
              <img
                src="/kinet-logo-lockup.svg"
                alt="Kinet Solutions"
                className="h-14 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-white/60">
              Reliable web &amp; mobile apps for serious founders.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 sm:gap-x-7"
          >
            {footerNavLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => handleSectionNav(link.to)}
                className="text-sm text-white/75 hover:text-white transition-colors duration-150 min-h-11 inline-flex items-center px-0.5 sm:px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex w-full flex-col items-center gap-3 border-t border-white/[0.08] pt-6 text-xs text-white/60 sm:flex-row sm:justify-between">
            <p className="tabular-nums">
              © {currentYear} Kinet Solutions. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center text-white/60 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
                >
                  {link.label}
                </a>
              ))}
              <span className="text-white/25" aria-hidden>
                /
              </span>
              {legalNavLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="inline-flex min-h-9 items-center text-white/60 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
