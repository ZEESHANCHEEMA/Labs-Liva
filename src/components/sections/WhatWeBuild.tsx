'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { serviceCards, serviceCardVariants } from '@/constants';

const WhatWeBuild = () => (
  <section id="services" className="bg-page relative overflow-hidden py-32 md:py-40">
    <div
      className="pointer-events-none absolute top-0 left-1/2 h-150 w-225 -translate-x-1/2"
      style={{
        background: 'radial-gradient(ellipse at center top, var(--orb-blue) 0%, transparent 60%)',
      }}
    />
    <div className="grid-overlay absolute inset-0 opacity-40" />

    <div className="mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="mb-20"
      >
        <div className="section-label mb-6">What We Build</div>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2
            className="text-hi max-w-2xl text-[clamp(2.2rem,5vw,4rem)] leading-none font-black tracking-[-0.03em]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Every System Your <span className="text-gradient">Business Needs</span>
          </h2>
          <p className="text-md max-w-sm text-base leading-relaxed md:text-right">
            From consumer apps to enterprise platforms — we build, own, and ship the full stack with
            zero compromise.
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {serviceCards.map((service) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              variants={serviceCardVariants}
              className={`group glass card-lift relative rounded-2xl border border-[var(--border-default)] p-7 transition-all duration-400 ${service.border} ${service.glow} overflow-hidden`}
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${service.accent} rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />
              <div className="relative z-10">
                <div
                  className={`mb-5 inline-flex rounded-xl border border-[var(--border-default)] bg-white/[0.04] p-3 ${service.iconColor}`}
                >
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3
                  className="text-hi mb-3 text-base font-bold tracking-[-0.01em]"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {service.title}
                </h3>
                <p className="text-md mb-5 text-sm leading-[1.7]">{service.description}</p>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase ${service.iconColor} translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100`}
                >
                  Learn More <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  </section>
);

export default WhatWeBuild;
