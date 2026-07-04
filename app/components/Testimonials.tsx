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
            Recognised Excellence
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
            <div className="flex items-center gap-2 rounded-full bg-gold/10 px-3 py-1.5">
              <svg
                className="h-5 w-5 text-gold"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0V7.875A2.625 2.625 0 0012 5.25c-1.036 0-1.875.84-1.875 1.875v8.25M15 12.75a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="font-body text-xs font-semibold text-leather">
                2× National WCF Prize Winner
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 shadow-sm">
              <svg
                className="h-5 w-5 text-forest"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z"
                />
              </svg>
              <span className="font-body text-xs font-medium text-charcoal/70">
                Evesham Observer
              </span>
            </div>
          </div>

          <blockquote>
            <p className="font-body text-lg leading-relaxed text-charcoal/80">
              &ldquo;Pip Rowland has been recognised nationally with 2 Worshipful
              Company of Farriers prizes — a testament to outstanding skill and
              dedication. Featured in the Evesham Observer, Pip serves horse
              owners across Worcestershire with award-winning farriery from
              Rowland Farriers Ltd.&rdquo;
            </p>
            <footer className="mt-6 font-body">
              <cite className="not-italic">
                <span className="font-semibold text-charcoal">
                  Evesham Observer
                </span>
                <span className="text-charcoal/60"> — Local Press</span>
              </cite>
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
