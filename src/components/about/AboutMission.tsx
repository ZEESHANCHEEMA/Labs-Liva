'use client';

import { motion } from 'framer-motion';
import { beliefs } from '@/constants';

const AboutMission = () => (
  <section className="bg-surface relative overflow-hidden py-24">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="section-label mb-8">Our Mission</div>
          <h2
            className="text-hi mb-6 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-black tracking-[-0.03em]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            We exist to make <span className="text-gradient">exceptional software</span> the norm.
          </h2>
          <p className="text-md mb-6 text-base leading-relaxed">
            Too many businesses are held back by software that was built fast and forgotten.
            Codebases that nobody dares touch. Features that take months to ship because the
            foundation is crumbling.
          </p>
          <p className="text-md text-base leading-relaxed">
            We build the opposite. Systems that are a pleasure to extend, that handle growth without
            rewrites, and that the next engineer who joins will actually want to work in.
          </p>
        </motion.div>

        <div className="space-y-5">
          {beliefs.map((b, i) => (
            <motion.div
              key={b.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="glass group rounded-2xl border border-[var(--border-default)] p-6 transition-colors duration-300 hover:border-[var(--border-hover)]"
            >
              <div className="flex items-start gap-5">
                <span
                  className="text-lo mt-1 shrink-0 text-3xl leading-none font-black"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  {b.number}
                </span>
                <div>
                  <h3
                    className="text-hi mb-2 text-sm font-bold"
                    style={{ fontFamily: 'var(--font-space-grotesk)' }}
                  >
                    {b.title}
                  </h3>
                  <p className="text-md text-sm leading-[1.75]">{b.body}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutMission;
