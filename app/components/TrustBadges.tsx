'use client';

import { motion } from 'framer-motion';
import { useMotionSafe } from '../lib/motion';

const badges = [
  {
    title: 'DWCF Qualified',
    description:
      'Diploma of the Worshipful Company of Farriers — the highest UK farriery qualification and gold standard of the profession.',
    icon: (
      <svg
        className="h-10 w-10 text-gold"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"
        />
      </svg>
    ),
  },
  {
    title: '5-Star Google Rated',
    description:
      'Consistently rated 5.0 stars by horse owners across the West Midlands for professionalism and quality of work.',
    icon: (
      <div className="flex gap-0.5" aria-label="5 out of 5 stars">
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
    ),
  },
  {
    title: 'Serving West Midlands',
    description:
      'Covering Bromsgrove, Birmingham, Worcestershire, Warwickshire and Staffordshire with reliable, punctual service.',
    icon: (
      <svg
        className="h-10 w-10 text-gold"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
];

export default function TrustBadges() {
  const motionSafe = useMotionSafe();

  return (
    <section className="bg-cream px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-12 text-center"
          initial={motionSafe.whileInView.initial}
          whileInView={motionSafe.whileInView.whileInView}
          viewport={{ once: true, margin: '-80px' }}
          transition={motionSafe.transition(0)}
        >
          <h2 className="font-display text-3xl font-bold text-charcoal md:text-4xl">
            Why Horse Owners Trust Richard
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              className="rounded-2xl bg-mist p-8 text-center shadow-sm"
              initial={motionSafe.whileInView.initial}
              whileInView={motionSafe.whileInView.whileInView}
              viewport={{ once: true, margin: '-60px' }}
              transition={motionSafe.transition(index * motionSafe.stagger)}
            >
              <div className="mb-4 flex justify-center">{badge.icon}</div>
              <h3 className="font-display text-xl font-bold text-charcoal">
                {badge.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-charcoal/70">
                {badge.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
