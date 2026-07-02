'use client';

import { useReducedMotion } from 'framer-motion';

export function useMotionSafe() {
  const prefersReducedMotion = useReducedMotion();

  return {
    prefersReducedMotion: prefersReducedMotion ?? false,
    fadeUp: prefersReducedMotion
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
        },
    fadeIn: prefersReducedMotion
      ? { initial: { opacity: 1 }, animate: { opacity: 1 } }
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
        },
    slideLeft: prefersReducedMotion
      ? { initial: { opacity: 1, x: 0 }, animate: { opacity: 1, x: 0 } }
      : {
          initial: { opacity: 0, x: -40 },
          animate: { opacity: 1, x: 0 },
        },
    slideRight: prefersReducedMotion
      ? { initial: { opacity: 1, x: 0 }, animate: { opacity: 1, x: 0 } }
      : {
          initial: { opacity: 0, x: 40 },
          animate: { opacity: 1, x: 0 },
        },
    whileInView: prefersReducedMotion
      ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
        },
    transition: (delay = 0) =>
      prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.6, delay, ease: 'easeOut' as const },
    stagger: prefersReducedMotion ? 0 : 0.15,
    hoverScale: prefersReducedMotion ? {} : { scale: 1.03 },
  };
}
