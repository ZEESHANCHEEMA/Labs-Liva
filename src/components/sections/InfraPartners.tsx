'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { platforms } from '@/constants';

const InfraPartners = () => (
  <section className="bg-page relative overflow-hidden py-20">
    <div className="grid-overlay absolute inset-0 opacity-20" />
    <div className="absolute top-0 right-0 left-0 h-px bg-linear-to-r from-transparent via-[var(--border-default)] to-transparent" />
    <div className="absolute right-0 bottom-0 left-0 h-px bg-linear-to-r from-transparent via-[var(--border-default)] to-transparent" />

    <div className="mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="text-lo mb-3 text-[10px] font-semibold tracking-[0.3em] uppercase">
            Your Stack. Your Call.
          </p>
          <h2
            className="text-hi text-[clamp(1.6rem,3vw,2.4rem)] leading-none font-black tracking-[-0.03em]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            We Work On <span className="text-gradient">Whatever You Need.</span>
          </h2>
        </div>
        <div className="max-w-sm md:text-right">
          <p className="text-md mb-3 text-sm leading-relaxed">
            Already on AWS? Great. Prefer Vercel? Done. Own a domain at GoDaddy? We handle it. You
            keep full control — we just make it work.
          </p>
          <div className="flex items-center gap-2 md:justify-end">
            <CheckCircle
              size={13}
              className="shrink-0 text-[var(--devsoul-primary)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="text-lo text-xs">No lock-in. No migration pressure. Ever.</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {platforms.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: gi * 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="glass rounded-2xl border border-[var(--border-default)] p-5 transition-colors duration-300 hover:border-[var(--border-hover)]"
          >
            <div className="mb-4 flex items-center gap-2 border-b border-[var(--border-default)] pb-4">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: group.color }}
              />
              <span className="text-lo text-[10px] font-bold tracking-[0.2em] uppercase">
                {group.category}
              </span>
            </div>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between gap-2">
                  <span
                    className="text-hi text-sm font-semibold"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {item.name}
                  </span>
                  <span className="text-lo shrink-0 text-[9px] tracking-[0.1em] uppercase">
                    {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-lo mt-8 text-center text-xs"
      >
        Not on the list? Does not matter — if it runs software, we can deploy on it.
      </motion.p>
    </div>
  </section>
);

export default InfraPartners;
