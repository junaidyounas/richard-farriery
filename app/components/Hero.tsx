'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { BUSINESS } from '../lib/constants';
import { useMotionSafe } from '../lib/motion';
import PlaceholderImage from './PlaceholderImage';
import { IMAGES } from '../lib/images';

export default function Hero() {
  const motionSafe = useMotionSafe();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <PlaceholderImage
          alt="Richard Phillips DWCF farrier at work with horses"
          src={IMAGES.hero}
          fill
          priority
          className="absolute inset-0 h-full w-full"
          icon="horse"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-32 text-center">
        <div className="rounded-3xl border border-cream/10 bg-charcoal/40 px-6 py-10 shadow-2xl backdrop-blur-md md:px-12 md:py-12">
        <motion.span
          className="mb-4 inline-block rounded-full border border-gold/50 bg-forest/80 px-4 py-1.5 font-body text-sm font-medium text-gold shadow-lg"
          {...motionSafe.fadeIn}
          transition={motionSafe.transition(0.2)}
        >
          DWCF Qualified — The Gold Standard of UK Farriery
        </motion.span>

        <motion.h1
          className="font-display text-4xl font-bold leading-tight text-cream drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] md:text-6xl lg:text-7xl"
          {...motionSafe.fadeUp}
          transition={motionSafe.transition(0.6)}
        >
          West Midlands&apos; Trusted DWCF Qualified Farrier
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl font-body text-lg text-cream drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] md:text-xl"
          {...motionSafe.fadeUp}
          transition={motionSafe.transition(0.8)}
        >
          Richard Phillips DWCF provides professional, punctual farriery across
          Bromsgrove, Birmingham, Worcestershire and surrounding areas. Your
          horse deserves the highest standard of hoof care.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          {...motionSafe.fadeUp}
          transition={motionSafe.transition(1.0)}
        >
          <a
            href={BUSINESS.phoneTel}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-8 py-4 font-body font-semibold text-forest transition-colors hover:bg-gold/90 sm:w-auto"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Call Now
          </a>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-cream bg-forest/50 px-8 py-4 font-body font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-forest sm:w-auto"
          >
            Book a Visit
          </Link>
        </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.div
          className="flex flex-col items-center gap-2 text-cream/60"
          animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <span className="font-body text-xs uppercase tracking-widest">
            Scroll
          </span>
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
