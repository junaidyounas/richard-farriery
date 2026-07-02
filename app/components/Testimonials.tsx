'use client';

import { motion } from 'framer-motion';
import { useMotionSafe } from '../lib/motion';

export default function Testimonials() {
  const motionSafe = useMotionSafe();

  return (
    <section className="bg-mist px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <motion.div
          className="mb-8 text-center"
          initial={motionSafe.whileInView.initial}
          whileInView={motionSafe.whileInView.whileInView}
          viewport={{ once: true, margin: '-80px' }}
          transition={motionSafe.transition(0)}
        >
          <h2 className="font-display text-3xl font-bold text-charcoal md:text-4xl">
            What Horse Owners Say
          </h2>
        </motion.div>

        <motion.div
          className="relative rounded-2xl bg-cream p-8 shadow-sm md:p-10"
          initial={motionSafe.whileInView.initial}
          whileInView={motionSafe.whileInView.whileInView}
          viewport={{ once: true, margin: '-60px' }}
          transition={motionSafe.transition(0.2)}
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className="h-6 w-6 text-gold"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="font-body text-xs font-medium text-charcoal/70">
                Google Review
              </span>
            </div>
          </div>

          <blockquote>
            <p className="font-body text-lg leading-relaxed text-charcoal/80">
              &ldquo;Richard is always on time, incredibly professional and
              clearly knows his craft inside out. You can tell he&apos;s DWCF
              qualified — the quality of his work is outstanding. Our horses have
              never been in better shape. Highly recommend to anyone in the West
              Midlands looking for a reliable farrier.&rdquo;
            </p>
            <footer className="mt-6 font-body">
              <cite className="not-italic">
                <span className="font-semibold text-charcoal">
                  Sarah M.
                </span>
                <span className="text-charcoal/60"> — Bromsgrove</span>
              </cite>
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
