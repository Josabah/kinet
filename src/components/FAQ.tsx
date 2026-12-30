import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqs } from '@/data/faqs';

const easeOutQuint = [0.22, 1, 0.36, 1] as const;

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <section id="faq" className="section-padding relative bg-background scroll-mt-16">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.28, ease: easeOutQuint }}
          className="mx-auto w-full max-w-2xl"
        >
          <header className="section-header text-center">
            <h2 className="section-title text-h3 sm:text-h2">
              Frequently asked questions
            </h2>
          </header>

          <Accordion type="single" collapsible className="w-full border-t border-heading/[0.10]">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="w-full border-b border-heading/[0.10]"
              >
                <AccordionTrigger className="w-full py-5 text-left text-heading hover:text-heading/80">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-left text-body leading-relaxed text-muted-foreground max-w-[60ch]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
