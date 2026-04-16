'use client';

import { motion } from 'framer-motion';
import { serviceDetails } from '@/constants';

const ServicesList = () => (
  <section className="bg-surface relative overflow-hidden py-24">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {serviceDetails.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="glass group card-lift relative overflow-hidden rounded-2xl border border-[var(--border-default)] p-8 transition-all duration-300 hover:border-[var(--border-hover)]"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(ellipse at top left, ${service.accent}08 0%, transparent 60%)`,
                }}
              />
              <div className="relative z-10">
                <div className="mb-5 flex items-start gap-5">
                  <div
                    className="shrink-0 rounded-xl border border-[var(--border-default)] p-3"
                    style={{ background: `${service.accent}10`, color: service.accent }}
                  >
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      className="text-hi text-lg font-black tracking-[-0.02em]"
                      style={{ fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="mt-1 text-xs font-semibold tracking-[0.1em] uppercase"
                      style={{ color: service.accent }}
                    >
                      {service.tagline}
                    </p>
                  </div>
                </div>
                <p className="text-md mb-5 text-sm leading-[1.8]">{service.body}</p>
                <div className="flex flex-wrap gap-2">
                  {service.stack.map((s) => (
                    <span
                      key={s}
                      className="text-lo rounded-full border border-[var(--border-default)] px-2.5 py-1 text-[9px] tracking-[0.1em] uppercase"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesList;
