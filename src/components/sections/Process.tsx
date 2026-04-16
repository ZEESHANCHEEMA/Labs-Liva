'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { processSteps } from '@/constants';

const Process = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.85], ['0%', '100%']);

  return (
    <section id="process" className="bg-page relative overflow-hidden py-32 md:py-40">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 0%, var(--orb-cyan) 0%, transparent 60%)',
        }}
      />
      <div className="mx-auto max-w-7xl px-6" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="mb-20 text-center"
        >
          <div className="section-label mx-auto mb-6">How We Work</div>
          <h2
            className="text-hi mb-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-black tracking-[-0.03em]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            From Vision <span className="text-gradient">to Launch</span>
          </h2>
          <p className="text-md mx-auto max-w-lg text-base leading-relaxed">
            A six-phase methodology built around transparency, precision, and on-time delivery.
            Every project. Every time. No exceptions.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-[18px] hidden w-px bg-[var(--border-default)] sm:block md:left-1/2 md:-translate-x-px">
            <motion.div
              className="absolute top-0 left-0 w-full bg-linear-to-b from-[var(--devsoul-primary)] via-[var(--color-secondary)] to-[var(--color-accent)]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-16 md:space-y-24">
            {processSteps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                  className={`relative flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-16 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="absolute left-0 hidden items-center justify-center sm:flex md:left-1/2 md:-translate-x-1/2">
                    <div
                      className={`h-9 w-9 rounded-full bg-linear-to-br ${step.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <span className="text-[9px] font-black text-black">{step.number}</span>
                    </div>
                  </div>
                  <div className={`flex-1 sm:pl-12 md:pl-0 ${isEven ? 'md:pr-20' : 'md:pl-20'}`}>
                    <div className="glass rounded-2xl border border-[var(--border-default)] p-7 transition-all duration-300 hover:border-[var(--border-hover)] md:p-9">
                      <div className="mb-5 flex items-start gap-4">
                        <span
                          className={`bg-linear-to-r text-4xl font-black ${step.gradient} bg-clip-text leading-none text-transparent`}
                          style={{ fontFamily: 'var(--font-space-grotesk)' }}
                        >
                          {step.number}
                        </span>
                        <div>
                          <h3
                            className="text-hi text-xl font-bold"
                            style={{ fontFamily: 'var(--font-space-grotesk)' }}
                          >
                            {step.title}
                          </h3>
                          <p className="text-md mt-0.5 text-sm">{step.subtitle}</p>
                        </div>
                      </div>
                      <p className="text-md mb-6 text-sm leading-[1.8]">{step.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-lo rounded-full border border-[var(--border-default)] px-3 py-1.5 text-[10px] font-medium tracking-[0.1em] uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="hidden flex-1 md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
