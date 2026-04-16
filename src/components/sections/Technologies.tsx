'use client';

import { motion } from 'framer-motion';
import { techCategories, techItemVariants } from '@/constants';

const Technologies = () => (
  <section id="technology" className="bg-surface relative overflow-hidden py-32 md:py-40">
    <div
      className="pointer-events-none absolute top-1/2 left-1/2 h-150 w-200 -translate-x-1/2 -translate-y-1/2"
      style={{
        background: 'radial-gradient(ellipse at center, var(--orb-violet) 0%, transparent 65%)',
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
        <div className="section-label mx-auto mb-6">Our Arsenal</div>
        <h2
          className="text-hi mb-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] font-black tracking-[-0.03em]"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Battle-Tested <span className="text-gradient">Technologies</span>
        </h2>
        <p className="text-md mx-auto max-w-lg text-base leading-relaxed">
          Every tool in our stack is chosen for performance, long-term reliability, and developer
          sanity. No hype. No shortcuts. Just the right tool for the right problem.
        </p>
      </motion.div>

      <div className="space-y-12">
        {techCategories.map((cat, ci) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: ci * 0.1, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="mb-6 flex items-center gap-4">
              <span
                className={`bg-linear-to-r text-[10px] font-bold tracking-[0.3em] uppercase ${cat.color} bg-clip-text text-transparent`}
              >
                {cat.label}
              </span>
              <div className="h-px flex-1 bg-[var(--border-default)]" />
            </div>

            <motion.div
              className="flex flex-wrap gap-3"
              variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {cat.techs.map((tech) => (
                <motion.div key={tech.name} variants={techItemVariants} className="group relative">
                  <div className="glass relative flex items-center gap-2.5 rounded-xl border border-[var(--border-default)] px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-hover)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
                    <div
                      className={`absolute inset-0 rounded-xl bg-linear-to-br ${cat.color} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]`}
                    />
                    <span className="relative z-10 text-base leading-none">{tech.emoji}</span>
                    <span className="text-md group-hover:text-hi relative z-10 text-sm font-medium tracking-[-0.01em] transition-colors duration-200">
                      {tech.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="glass mt-20 flex flex-col items-center justify-between gap-8 rounded-2xl border border-[var(--border-default)] p-8 md:flex-row md:p-10"
      >
        <div>
          <p
            className="text-hi mb-2 text-lg font-bold"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            We follow the project, not the framework.
          </p>
          <p className="text-md max-w-md text-sm leading-relaxed">
            Already have an existing stack? We assess, adapt, and ship with it. If you need a
            recommendation from scratch, we architect for scale from day one.
          </p>
        </div>
        <a
          href="/#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="glass text-hi inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-default)] px-7 py-3.5 text-xs font-bold tracking-[0.12em] whitespace-nowrap uppercase transition-all duration-300 hover:border-[var(--border-hover)]"
        >
          Discuss Your Stack →
        </a>
      </motion.div>
    </div>
  </section>
);

export default Technologies;
