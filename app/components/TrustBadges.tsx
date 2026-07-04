'use client';

import { motion } from 'framer-motion';
import { useMotionSafe } from '../lib/motion';

const badges = [
  {
    title: '2× National WCF Prize Winner',
    description:
      'Winner of 2 national Worshipful Company of Farriers prizes — recognised excellence at the highest level of UK farriery.',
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
          d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0V7.875A2.625 2.625 0 0012 5.25c-1.036 0-1.875.84-1.875 1.875v8.25M15 12.75a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
  {
    title: 'Featured in Evesham Observer',
    description:
      'Profiled in the Evesham Observer for award-winning farriery — a trusted name in the local equestrian community.',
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
          d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z"
        />
      </svg>
    ),
  },
  {
    title: 'Serving Worcestershire',
    description:
      'Covering Evesham, Pershore, Broadway, Worcester and surrounding Worcestershire with a reliable 6-day working week.',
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
            Why Horse Owners Trust Pip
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
