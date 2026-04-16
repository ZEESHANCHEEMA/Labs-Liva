'use client';

import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Transition,
  type TargetAndTransition,
} from 'framer-motion';
import Link from 'next/link';
import { TICKER_ITEMS, heroStats, heroWords1, heroWords2 } from '@/constants';
import AnimatedCtaButton from '@/components/ui/AnimatedCtaButton';

const GlowOrb = ({
  style,
  animate,
  transition,
}: {
  style: React.CSSProperties;
  animate?: TargetAndTransition;
  transition?: Transition;
}) => (
  <motion.div
    className="pointer-events-none absolute rounded-full"
    style={style}
    animate={animate}
    transition={transition}
  />
);

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const parallaxX = useTransform(springX, [-1, 1], [-15, 15]);
  const parallaxY = useTransform(springY, [-1, 1], [-10, 10]);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const hero = heroRef.current;
    if (!hero) return;
    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 2);
      mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 2);
    };
    hero.addEventListener('mousemove', onMove, { passive: true });
    return () => hero.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY, isMobile]);

  const tickerAll = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      ref={heroRef}
      className="bg-page relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <GlowOrb
          style={{
            top: '-15%',
            left: '-12%',
            width: isMobile ? 300 : 700,
            height: isMobile ? 300 : 700,
            background: 'radial-gradient(circle, var(--orb-blue) 0%, transparent 65%)',
            filter: isMobile ? 'blur(40px)' : 'blur(80px)',
          }}
          animate={isMobile ? undefined : { x: [0, 60, 0], y: [0, -40, 0] }}
          transition={isMobile ? undefined : { duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        />
        <GlowOrb
          style={{
            bottom: '-20%',
            right: '-10%',
            width: isMobile ? 250 : 650,
            height: isMobile ? 250 : 650,
            background: 'radial-gradient(circle, var(--orb-violet) 0%, transparent 65%)',
            filter: isMobile ? 'blur(40px)' : 'blur(80px)',
          }}
          animate={isMobile ? undefined : { x: [0, -50, 0], y: [0, 35, 0] }}
          transition={isMobile ? undefined : { duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        {!isMobile && (
          <GlowOrb
            style={{
              top: '35%',
              right: '18%',
              width: 500,
              height: 500,
              background: 'radial-gradient(circle, var(--orb-cyan) 0%, transparent 65%)',
              filter: 'blur(60px)',
            }}
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <div className="grid-overlay absolute inset-0" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, var(--bg-page) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-6 text-center"
        style={isMobile ? undefined : { x: parallaxX, y: parallaxY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 md:mb-10"
        >
          <span className="section-label">
            <span className="animate-glow-pulse h-1.5 w-1.5 rounded-full bg-[var(--devsoul-primary)]" />
            Accepting Projects · 2026
          </span>
        </motion.div>

        <div className="mb-3 overflow-hidden">
          <motion.h1
            className="text-hi pb-3.5 text-[clamp(2rem,8vw,7.5rem)] leading-[0.95] font-black tracking-[-0.04em] md:leading-[0.88]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
            }}
          >
            {heroWords1.map((word, i) => (
              <motion.span
                key={i}
                className="mr-[0.2em] inline-block"
                variants={{
                  hidden: { opacity: 0, y: 80 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] as const },
                  },
                }}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        <div className="mb-6 overflow-hidden md:mb-10">
          <motion.h1
            className="text-gradient text-[clamp(2rem,8vw,7.5rem)] leading-[0.95] font-black tracking-[-0.04em] md:leading-[0.88]"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.5, ease: 'easeOut' }}
          >
            {heroWords2.map((word, i) => (
              <span key={i} className="mr-[0.2em] inline-block">
                {word}
              </span>
            ))}
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-md mx-auto mb-8 max-w-[560px] text-[clamp(1rem,1.8vw,1.2rem)] leading-[1.7] md:mb-12"
        >
          We architect, build, and launch digital products for companies that play to win.
          Full-stack. Enterprise-grade. Obsessively crafted.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.23, 1, 0.32, 1] }}
          className="mb-10 flex flex-wrap items-center justify-center gap-4 md:mb-20"
        >
          <AnimatedCtaButton
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            size="lg"
          >
            Start Your Project
            <span aria-hidden="true">→</span>
          </AnimatedCtaButton>
          <Link
            href="/#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="glass text-hi inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs font-bold tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5"
          >
            What We Build
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-16"
        >
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 + i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-hi mb-1 text-[clamp(1.5rem,3vw,2rem)] font-black"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {stat.value}
              </div>
              <div className="text-lo text-[10px] tracking-[0.2em] uppercase">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute right-0 bottom-0 left-0 overflow-hidden border-t border-[var(--border-default)] py-3"
      >
        <div className="animate-ticker flex whitespace-nowrap">
          {tickerAll.map((item, i) => (
            <span
              key={i}
              className="text-lo mx-5 inline-flex items-center text-[11px] font-medium tracking-[0.25em] uppercase"
            >
              {item}
              <span className="mx-5 opacity-30">·</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
