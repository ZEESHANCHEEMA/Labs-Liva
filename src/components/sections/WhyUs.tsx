'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { commitments, reasons } from '@/constants';

const AnimatedCounter = ({
  target,
  suffix,
  decimal,
}: {
  target: number;
  suffix: string;
  decimal: boolean;
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setCount(target);
        clearInterval(timer);
      } else setCount(decimal ? Math.round(current * 10) / 10 : Math.floor(current));
    }, 1800 / steps);
    return () => clearInterval(timer);
  }, [isInView, target, decimal]);

  return (
    <span ref={ref}>
      {decimal ? count.toFixed(1) : count}
      {suffix}
    </span>
  );
};

const WhyUs = () => (
  <section id="why-us" className="bg-page relative overflow-hidden py-32 md:py-40">
    <div
      className="pointer-events-none absolute top-1/2 left-1/2 h-175 w-250 -translate-x-1/2 -translate-y-1/2"
      style={{
        background: 'radial-gradient(ellipse at center, var(--orb-blue) 0%, transparent 65%)',
      }}
    />

    <div className="mx-auto max-w-7xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="mb-20 text-center"
      >
        <div className="section-label mx-auto mb-6">Why Labs Liva</div>
        <h2
          className="text-hi mb-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-black tracking-[-0.03em]"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Built Different. <span className="text-gradient">By Design.</span>
        </h2>
        <p className="text-md mx-auto max-w-lg text-base leading-relaxed">
          World-class software at a price that works for you. No bloated quotes, no hidden fees —
          just the best work you have ever seen, built within your budget.
        </p>
      </motion.div>

      {/* Commitment grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className="mb-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--border-default)] md:grid-cols-4"
      >
        {commitments.map((c) => (
          <div
            key={c.label}
            className="bg-page group relative px-4 py-6 text-center transition-colors duration-300 hover:bg-[var(--glass-bg)] sm:px-8 sm:py-10"
          >
            <div className="absolute top-0 left-1/2 h-px w-12 -translate-x-1/2 bg-linear-to-r from-transparent via-[var(--devsoul-primary)]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div
              className="text-hi mb-2 text-[clamp(1.6rem,3vw,2.4rem)] font-black"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              {c.raw !== null ? (
                <AnimatedCounter target={c.raw} suffix={c.suffix} decimal={c.decimal} />
              ) : (
                <>
                  {c.value}
                  {c.suffix}
                </>
              )}
            </div>
            <div className="text-lo text-[11px] tracking-[0.2em] uppercase">{c.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Reasons grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, i) => {
          const Icon = reason.icon;
          return (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className={`group glass rounded-2xl border border-[var(--border-default)] p-7 ${reason.borderColor} card-lift transition-all duration-300`}
            >
              <div
                className={`mb-5 inline-flex rounded-xl border border-[var(--border-default)] bg-[var(--glass-bg)] p-3 ${reason.iconColor}`}
              >
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3
                className="text-hi mb-3 text-base font-bold"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {reason.title}
              </h3>
              <p className="text-md text-sm leading-[1.75]">{reason.description}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Manifesto */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="glass relative mt-20 overflow-hidden rounded-2xl border border-[var(--border-default)] p-6 sm:p-10 md:p-14"
      >
        <div className="absolute top-0 left-0 h-px w-full bg-linear-to-r from-transparent via-[var(--devsoul-primary)]/20 to-transparent" />
        <div
          className="pointer-events-none absolute right-0 bottom-0 h-64 w-64"
          style={{
            background:
              'radial-gradient(circle at bottom right, var(--orb-blue) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 max-w-3xl">
          <span className="text-lo mb-6 block text-[10px] font-semibold tracking-[0.3em] uppercase">
            Our Starting Position
          </span>
          <p className="text-hi mb-8 text-lg leading-[1.7] font-light md:text-2xl">
            We believe exceptional software should not cost a fortune. Tell us your budget — we will
            build the best possible product within it. No compromises on quality.{' '}
            <span className="text-gradient font-semibold">Ever.</span>
          </p>
          <div className="flex items-center gap-4">
            <div className="h-10 w-px bg-linear-to-b from-[var(--devsoul-primary)]/60 to-transparent" />
            <div>
              <div
                className="text-hi text-sm font-bold"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Labs Liva
              </div>
              <div className="text-lo mt-0.5 text-xs">Founded 2026 · Built to last</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default WhyUs;
