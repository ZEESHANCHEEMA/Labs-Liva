'use client';

import { motion } from 'framer-motion';
import { servicesProcessSteps } from '@/constants';

const ServicesProcess = () => (
  <section className="bg-page relative overflow-hidden py-24">
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'radial-gradient(ellipse 60% 40% at 50% 50%, var(--orb-cyan) 0%, transparent 60%)',
      }}
    />

    <div className="mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="mb-16 text-center"
      >
        <div className="section-label mx-auto mb-6">How It Works</div>
        <h2
          className="text-hi text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-black tracking-[-0.03em]"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          From Idea to <span className="text-gradient">Production.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {servicesProcessSteps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="glass rounded-2xl border border-[var(--border-default)] p-7 transition-colors duration-300 hover:border-[var(--border-hover)]"
          >
            <span
              className="text-lo mb-5 block text-4xl leading-none font-black"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {s.n}
            </span>
            <h3
              className="text-hi mb-3 text-base font-bold"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {s.title}
            </h3>
            <p className="text-md text-sm leading-[1.75]">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesProcess;
