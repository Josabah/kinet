import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Plus } from 'lucide-react';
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
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative z-10 -mt-7 sm:-mt-10 bg-background pt-24 pb-24 sm:pt-28 sm:pb-28 md:pt-32 md:pb-32 scroll-mt-16"
    >
      <div ref={ref} className="container mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl">
          <motion.header
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.28, ease: easeOutQuint }}
            className="section-header text-center"
          >
            <h2 className="section-title text-h3 sm:text-h2 text-balance">
              Questions founders ask before we start.
            </h2>
            <p className="section-lead mx-auto max-w-[48ch] text-balance">
              Still unsure about scope, timeline, or ownership?{' '}
              <a
                href={`mailto:${CONTACT_DIRECT.email}`}
                className="rounded-sm font-medium text-heading/80 transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Email us directly
              </a>
              .
            </p>
          </motion.header>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.3,
              delay: prefersReducedMotion ? 0 : 0.05,
              ease: easeOutQuint,
            }}
          >
            <Accordion type="single" collapsible className="flex flex-col gap-1.5">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`item-${index}`}
                  className="rounded-[20px] border-b-0 bg-transparent px-5 transition-[background-color,box-shadow] duration-200 ease-out-quint hover:bg-heading/[0.025] data-[state=open]:bg-[oklch(99.8%_0.002_90)] data-[state=open]:shadow-[0_1px_2px_oklch(21%_0.034_263/0.05),0_12px_28px_-12px_oklch(21%_0.034_263/0.10),0_0_0_1px_oklch(21%_0.034_263/0.06),inset_0_1px_0_oklch(100%_0_0/0.85)]"
                >
                  <AccordionTrigger className="group w-full items-center gap-0 rounded-[16px] py-[1.125rem] text-left text-heading hover:text-heading focus-visible:ring-offset-0 [&>span:first-child]:flex-1 [&>svg]:hidden">
                    <span className="flex w-full items-center justify-between gap-4">
                      <span className="font-display text-[1rem] sm:text-[1.0625rem] font-semibold leading-snug tracking-[-0.015em] text-heading">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-heading/[0.04] text-muted-foreground transition-[transform,background-color,color] duration-200 ease-out-quint group-hover:bg-heading/[0.07] group-hover:text-heading group-data-[state=open]:rotate-45 group-data-[state=open]:bg-primary/10 group-data-[state=open]:text-primary"
                      >
                        <Plus className="h-3.5 w-3.5 stroke-[2]" />
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pr-11 text-left text-body leading-relaxed text-muted-foreground max-w-[60ch]">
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
