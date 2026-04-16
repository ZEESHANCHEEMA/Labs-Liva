'use client';

import { motion } from 'framer-motion';

const ServicesHero = () => (
  <section className="bg-page relative overflow-hidden pt-40 pb-24">
    <div className="grid-overlay absolute inset-0 opacity-30" />
    <div
      className="pointer-events-none absolute top-0 left-1/2 h-150 w-225 -translate-x-1/2"
      style={{
        background: 'radial-gradient(ellipse at center top, var(--orb-violet) 0%, transparent 60%)',
      }}
    />

    <div className="mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="section-label mb-8">What We Build</div>
        <h1
          className="text-hi mb-8 max-w-5xl text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-black tracking-[-0.04em]"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Every System Your <span className="text-gradient">Business Demands.</span>
        </h1>
        <p className="text-md max-w-2xl text-[clamp(1rem,2vw,1.2rem)] leading-[1.7]">
          From consumer-facing apps to backend infrastructure — we engineer the full stack with zero
          compromise on performance, security, or scalability.
        </p>
      </motion.div>
    </div>
  </section>
);

export default ServicesHero;
