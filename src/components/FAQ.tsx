import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CONTACT_DIRECT } from '@/config/contact';
import { faqs } from '@/data/faqs';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <section id="faq" className="relative z-10 -mt-7 sm:-mt-10 bg-background pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 scroll-mt-16">
      <div ref={ref} className="container mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16 xl:gap-20">
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.28, ease: easeOutQuint }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.1em] text-primary">
              FAQ
            </p>
            <h2 className="section-title text-h3 sm:text-h2 text-balance">
              Questions founders ask before we start.
            </h2>
            <p className="section-lead max-w-[38ch]">
              Still unsure about scope, timeline, or ownership?{' '}
              <a
                href={`mailto:${CONTACT_DIRECT.email}`}
                className="font-medium text-heading underline decoration-heading/25 underline-offset-[0.24em] transition-colors duration-150 hover:text-primary hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Email us directly
              </a>
              .
            </p>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.05, ease: easeOutQuint }}
          >
            <Accordion type="single" collapsible className="w-full border-t border-heading/[0.10]">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="w-full border-b border-heading/[0.10] transition-colors duration-150 data-[state=open]:border-primary/40"
                >
                  <AccordionTrigger className="w-full gap-4 py-5 text-left text-heading hover:text-primary data-[state=open]:text-heading [&[data-state=open]>svg]:text-primary">
                    <span className="flex items-baseline gap-4 pr-2">
                      <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-[1.0625rem] sm:text-lg font-semibold leading-snug tracking-[-0.01em]">
                        {faq.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-8 sm:pl-9 text-left text-body leading-relaxed text-muted-foreground max-w-[58ch] pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
