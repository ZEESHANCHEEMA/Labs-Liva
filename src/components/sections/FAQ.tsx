'use client';

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion';
import { faqs } from '@/constants';

const FAQ = () => (
  <section id="faq" className="bg-surface relative overflow-hidden py-32 md:py-40">
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 60% 40% at 50% 100%, var(--orb-violet) 0%, transparent 60%)',
      }}
    />

    <div className="relative z-10 mx-auto max-w-4xl px-6">
      <div className="mb-16 text-center">
        <div className="section-label mx-auto mb-6">FAQ</div>
        <h2
          className="text-hi mb-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-black tracking-[-0.03em]"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Got Questions? <span className="text-gradient">We Got Answers.</span>
        </h2>
        <p className="text-md mx-auto max-w-lg text-base leading-relaxed">
          Everything you need to know before getting started. Straight talk, no jargon.
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="glass rounded-2xl border border-[var(--border-default)] transition-colors duration-300 data-[state=open]:border-[var(--devsoul-primary)]/20"
          >
            <AccordionTrigger
              className="text-hi px-6 py-6 text-sm leading-[1.4] font-semibold hover:no-underline md:px-7 md:py-7 md:text-base"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-md px-6 pb-6 text-sm leading-[1.8] md:px-7 md:pb-7">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-12 text-center">
        <p className="text-lo mb-4 text-sm">Still have questions?</p>
        <a
          href="mailto:support@labsliva.com"
          className="glass text-hi inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-8 py-4 text-xs font-bold tracking-[0.12em] uppercase transition-all duration-300 hover:border-[var(--border-hover)]"
        >
          Email Us →
        </a>
      </div>
    </div>
  </section>
);

export default FAQ;
