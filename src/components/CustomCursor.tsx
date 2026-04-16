'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const fineRef = useRef(false);
  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);
  const clickingRef = useRef(false);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  const dotX = useSpring(mx, { stiffness: 800, damping: 30 });
  const dotY = useSpring(my, { stiffness: 800, damping: 30 });
  const ringX = useSpring(mx, { stiffness: 200, damping: 28 });
  const ringY = useSpring(my, { stiffness: 200, damping: 28 });

  const ringSize = useMotionValue(32);
  const dotSize = useMotionValue(5);
  const opacity = useMotionValue(0);
  const glowOpacity = useMotionValue(0);

  const ringSizeSpring = useSpring(ringSize, { stiffness: 300, damping: 25 });
  const dotSizeSpring = useSpring(dotSize, { stiffness: 300, damping: 25 });

  const updateVisuals = useCallback(() => {
    const visible = visibleRef.current;
    const hovering = hoveringRef.current;
    const clicking = clickingRef.current;

    opacity.set(visible ? 1 : 0);
    ringSize.set(hovering ? 48 : clicking ? 20 : 32);
    dotSize.set(clicking ? 3 : 5);
    glowOpacity.set(hovering && visible ? 1 : 0);
  }, [opacity, ringSize, dotSize, glowOpacity]);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    fineRef.current = fine;
    if (!fine || prefersReduced) return;

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        updateVisuals();
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          'a, button, [data-cursor], input, textarea, select, [data-slot="accordion-trigger"]',
        )
      ) {
        hoveringRef.current = true;
        updateVisuals();
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest(
          'a, button, [data-cursor], input, textarea, select, [data-slot="accordion-trigger"]',
        )
      ) {
        hoveringRef.current = false;
        updateVisuals();
      }
    };

    const onDown = () => {
      clickingRef.current = true;
      updateVisuals();
    };
    const onUp = () => {
      clickingRef.current = false;
      updateVisuals();
    };
    const onBlur = () => {
      visibleRef.current = false;
      updateVisuals();
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mouseout', onOut, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    window.addEventListener('mouseleave', onBlur);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mouseout', onOut);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mouseleave', onBlur);
    };
  }, [mx, my, updateVisuals]);

  useEffect(() => {
    fineRef.current = window.matchMedia('(pointer: fine)').matches;
  }, []);

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full border border-[var(--devsoul-primary)]/50"
        style={{
          x: ringX,
          y: ringY,
          width: ringSizeSpring,
          height: ringSizeSpring,
          translateX: '-50%',
          translateY: '-50%',
          opacity,
        }}
      />

      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-[var(--devsoul-primary)]"
        style={{
          x: dotX,
          y: dotY,
          width: dotSizeSpring,
          height: dotSizeSpring,
          translateX: '-50%',
          translateY: '-50%',
          opacity,
          boxShadow: '0 0 8px rgba(32,209,140,0.55)',
        }}
      />

      {/* Glow trail */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          width: 80,
          height: 80,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(32,209,140,0.14) 0%, transparent 70%)',
          opacity: glowOpacity,
        }}
      />
    </>
  );
};

export default CustomCursor;
