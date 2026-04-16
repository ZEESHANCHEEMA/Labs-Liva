'use client';

import { motion } from 'framer-motion';
import { coreValues } from '@/constants';

const AboutValues = () => (
  <section className="bg-page relative overflow-hidden py-24">
    <div className="mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="mb-16 text-center"
      >
        <div className="section-label mx-auto mb-6">Our Values</div>
        <h2
          className="text-hi text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-black tracking-[-0.03em]"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          The Principles We <span className="text-gradient">Never Compromise.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coreValues.map((v, i) => {
          const Icon = v.icon;
          return (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="glass card-lift rounded-2xl border border-[var(--border-default)] p-7 transition-all duration-300 hover:border-[var(--border-hover)]"
            >
              <div
                className={`mb-5 inline-flex rounded-xl border border-[var(--border-default)] bg-[var(--glass-bg)] p-3 ${v.color}`}
              >
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3
                className="text-hi mb-3 text-base font-bold"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {v.title}
              </h3>
              <p className="text-md text-sm leading-[1.75]">{v.body}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default AboutValues;
