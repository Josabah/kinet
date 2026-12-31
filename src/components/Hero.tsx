import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import HeroCanvas from '@/components/HeroCanvas';
import FeaturedWork from '@/components/FeaturedWork';
import { scrollToPath } from '@/lib/sectionNavigation';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
  const { pathname } = useLocation();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle depth parallax on the copy lockup as the showcase & light folio sheet glide up.
  const copyY = useTransform(scrollYProgress, [0, 0.65], [0, -28]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.48]);

  const handleSeeWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById('projects');
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="ink-grain relative overflow-hidden bg-[#071124] pt-24 pb-20 sm:pt-28 sm:pb-24 md:pt-[7.25rem] md:pb-28"
    >
      {/* Layered non-grid atmospheric depth + living kinetic silk ribbons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Deep ambient sapphire & amber base depth (subtle, never flat) */}
        <div
          className="hero-aura-cobalt absolute -left-[16%] -top-[24%] h-[82%] w-[70%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(29, 78, 158, 0.30) 0%, rgba(15, 38, 86, 0.14) 48%, transparent 74%)',
          }}
        />
        <div
          className="hero-aura-orange absolute -right-[14%] bottom-[-4%] h-[76%] w-[62%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255, 90, 0, 0.18) 0%, rgba(255, 110, 38, 0.06) 46%, transparent 74%)',
          }}
        />

        {/* Living Canvas2D kinetic ribbon topography */}
        <HeroCanvas containerRef={sectionRef} />

        {/* Subtle editorial reading veil directly behind the headline so contrast stays razor-sharp */}
        <div
          className="absolute left-1/2 top-[26%] h-[340px] w-[min(92vw,880px)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(7, 17, 36, 0.72) 0%, rgba(7, 17, 36, 0.32) 52%, transparent 78%)',
          }}
        />

        {/* Hairline zenith rim crowning the opening viewport */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 12%, rgba(147, 197, 253, 0.24) 50%, transparent 88%)',
          }}
        />
      </div>

      {/* Top atmospheric focus: Headline, subhead, CTAs */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="container mx-auto px-6 relative z-10 max-w-6xl"
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: easeOutQuint }}
            className="text-[2.25rem] sm:text-h2 md:text-h1 font-display font-bold text-[#F8F9FA] tracking-[-0.03em] leading-[1.05]"
          >
            <span className="sm:whitespace-nowrap">Reliable Web &amp; Mobile Apps</span>
            <br />
            <span className="sm:whitespace-nowrap">
              for Serious <span className="text-[#FF6E26]">Founders</span>
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.05, ease: easeOutQuint }}
            className="mt-4 md:mt-5 text-body sm:text-[1.0625rem] text-[#CBD5E1] max-w-[52rem] mx-auto leading-[1.6] text-balance"
          >
            <span className="block">
              Built fast by a small, handpicked team of AI-native designers and engineers.
            </span>
            <span className="block mt-1 sm:mt-0.5">
              Spend your time on sales and growth instead of managing slow agencies or chasing freelancers.
            </span>
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.34, delay: 0.1, ease: easeOutQuint }}
            className="mt-7 md:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5"
          >
            <Link
              to="/contact"
              onClick={() => {
                if (pathname === '/contact') {
                  scrollToPath('/contact');
                }
              }}
              className="btn-primary w-full max-w-xs sm:w-auto sm:min-w-[216px] px-7 focus-visible:ring-offset-[#071124]"
            >
              Discuss your product
            </Link>
            <a
              href="#projects"
              onClick={handleSeeWork}
              className="btn-glass w-full max-w-xs sm:w-auto px-6"
            >
              See our work
            </a>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.14, ease: easeOutQuint }}
            className="mt-5 text-xs sm:text-[13px] text-slate-400/85 tracking-[0.005em]"
          >
            Concept to launch in weeks · Backed by 30 days of free post-launch maintenance
          </motion.p>
        </div>
      </motion.div>

      {/* Unified moving showcase + verified reach constellation on the same continuous canvas */}
      <FeaturedWork heroRef={sectionRef} />
    </section>
  );
};

export default Hero;
