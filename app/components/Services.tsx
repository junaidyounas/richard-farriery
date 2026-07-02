'use client';

import { motion } from 'framer-motion';
import { useMotionSafe } from '../lib/motion';

const services = [
  {
    title: 'Hot & Cold Shoeing',
    description:
      'Expert hot and cold shoeing tailored to your horse\'s workload, conformation and discipline requirements.',
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z"
        />
      </svg>
    ),
  },
  {
    title: 'Hoof Trimming',
    description:
      'Routine barefoot trimming to maintain optimal hoof balance, health and comfort for your horse.',
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
        />
      </svg>
    ),
  },
  {
    title: 'Corrective Farriery',
    description:
      'Specialist corrective work for lameness, conformation issues and rehabilitation programmes.',
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"
        />
      </svg>
    ),
  },
  {
    title: 'Emergency Callouts',
    description:
      'Urgent farriery assistance when you need it most — lost shoes, lameness and emergency hoof care.',
    icon: (
      <svg
        className="h-8 w-8"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
        />
      </svg>
    ),
  },
];

export default function Services() {
  const motionSafe = useMotionSafe();

  return (
    <section className="bg-mist px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-12 text-center"
          initial={motionSafe.whileInView.initial}
          whileInView={motionSafe.whileInView.whileInView}
          viewport={{ once: true, margin: '-80px' }}
          transition={motionSafe.transition(0)}
        >
          <h2 className="font-display text-3xl font-bold text-charcoal md:text-4xl">
            Professional Farriery Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-charcoal/70">
            Comprehensive hoof care delivered with the expertise and precision
            that only a DWCF qualified farrier can provide.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group rounded-2xl bg-cream p-6 shadow-sm transition-shadow hover:shadow-md"
              initial={motionSafe.whileInView.initial}
              whileInView={motionSafe.whileInView.whileInView}
              viewport={{ once: true, margin: '-60px' }}
              transition={motionSafe.transition(index * 0.1)}
              whileHover={
                motionSafe.prefersReducedMotion
                  ? {}
                  : {
                      scale: 1.03,
                      transition: { duration: 0.2, ease: 'easeOut' },
                    }
              }
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-forest text-gold transition-colors group-hover:bg-leather">
                {service.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-charcoal">
                {service.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-charcoal/70">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
