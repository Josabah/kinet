import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { scrollToPath } from '@/lib/sectionNavigation';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
  const { pathname } = useLocation();

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-background pt-28 pb-12 sm:pt-32 sm:pb-14 md:pt-40 md:pb-16"
    >
      <div className="hero-field" aria-hidden="true" />
      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: easeOutQuint }}
            className="text-[2.25rem] sm:text-h2 md:text-h1 font-display font-bold text-heading tracking-[-0.03em] leading-[1.04]"
          >
            Products
            <br />
            <span className="sm:whitespace-nowrap">Founders Rely On</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.05, ease: easeOutQuint }}
            className="mt-5 md:mt-6 text-body sm:text-lead text-muted-foreground max-w-[46ch] mx-auto leading-relaxed"
          >
            Web, mobile, backend, and AI products engineered to hold up under real users and real revenue.
          </motion.p>

          {/* 2x gap above hero CTA so headline descenders and paragraph breathe */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.1, ease: easeOutQuint }}
            className="mt-10 md:mt-12 flex justify-center"
          >
            <Link
              to="/contact"
              onClick={() => {
                if (pathname === '/contact') {
                  scrollToPath('/contact');
                }
              }}
              className="btn-primary w-full max-w-xs sm:w-auto sm:min-w-[240px] px-8"
            >
              Discuss your product
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
