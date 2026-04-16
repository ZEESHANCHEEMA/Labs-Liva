'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AnimatedCtaButton from '@/components/ui/AnimatedCtaButton';

const AboutCTA = () => (
  <section className="bg-page relative overflow-hidden py-24">
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 60% 50% at 50% 50%, var(--orb-blue) 0%, transparent 60%)',
      }}
    />

    <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="section-label mx-auto mb-8">Ready?</div>
        <h2
          className="text-hi mb-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-black tracking-[-0.03em]"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Let us build something <span className="text-gradient">worth talking about.</span>
        </h2>
        <p className="text-md mx-auto mb-10 max-w-lg text-base leading-relaxed">
          Every project gets our full attention. Tell us what you need and your budget — we will
          handle the rest.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <AnimatedCtaButton
            href="mailto:support@labsliva.com"
            size="lg"
          >
            Email Us
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </AnimatedCtaButton>
          <Link
            href="/services"
            className="glass text-hi inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-8 py-4 text-xs font-bold tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-hover)]"
          >
            Our Services
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutCTA;
