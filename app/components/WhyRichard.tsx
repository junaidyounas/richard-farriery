'use client';

import { motion } from 'framer-motion';
import { BUSINESS } from '../lib/constants';
import { useMotionSafe } from '../lib/motion';
import PlaceholderImage from './PlaceholderImage';
import { IMAGES } from '../lib/images';

const usps = [
  {
    title: '6-Day Working Week',
    description:
      'Pip operates a 6-day working week, making it easier to fit farriery appointments around your yard schedule.',
  },
  {
    title: '2× National WCF Prize Winner',
    description:
      'Winner of 2 national Worshipful Company of Farriers prizes — recognised excellence at the highest level of the profession.',
  },
  {
    title: 'Featured in Evesham Observer',
    description:
      'Trusted by horse owners across Worcestershire, with a profile in the Evesham Observer celebrating award-winning farriery.',
  },
];

export default function WhyRichard() {
  const motionSafe = useMotionSafe();

  return (
    <section className="bg-cream px-4 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={motionSafe.slideLeft.initial}
          whileInView={motionSafe.slideLeft.animate}
          viewport={{ once: true, margin: '-80px' }}
          transition={motionSafe.transition(0)}
        >
          <h2 className="font-display text-3xl font-bold text-charcoal md:text-4xl">
            Why Choose {BUSINESS.owner}?
          </h2>
          <p className="mt-4 font-body text-charcoal/70">
            When you choose an award-winning farrier, you&apos;re choosing
            proven skill and dedication. Pip brings professionalism, national
            recognition and exceptional hoof care to every yard visit.
          </p>

          <ul className="mt-8 space-y-6">
            {usps.map((usp) => (
              <li key={usp.title} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-charcoal">
                    {usp.title}
                  </h3>
                  <p className="mt-1 font-body text-sm text-charcoal/70">
                    {usp.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="space-y-6"
          initial={motionSafe.slideRight.initial}
          whileInView={motionSafe.slideRight.animate}
          viewport={{ once: true, margin: '-80px' }}
          transition={motionSafe.transition(0.2)}
        >
          <div className="overflow-hidden rounded-2xl">
            <PlaceholderImage
              alt="Horses receiving professional farriery care"
              src={IMAGES.farrier}
              className="aspect-[4/3] w-full object-cover object-[center_35%]"
              width={1200}
              height={900}
              icon="horse"
            />
          </div>

          <blockquote className="relative rounded-2xl border-l-4 border-gold bg-mist p-8">
            <svg
              className="absolute right-6 top-6 h-10 w-10 text-gold/20"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="font-display text-xl italic leading-relaxed text-charcoal">
              &ldquo;Your horse&apos;s hooves are the foundation of everything
              they do. As a 2× national WCF prize winner, I take that
              responsibility seriously — delivering expert care with respect
              for both horse and owner.&rdquo;
            </p>
            <footer className="mt-4 font-body text-sm font-semibold text-leather">
              — {BUSINESS.owner}
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
