'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import { BUSINESS } from '../lib/constants';

const faqs = [
  {
    question: 'What are the WCF national prizes?',
    answer:
      'The Worshipful Company of Farriers (WCF) awards national prizes to farriers who demonstrate exceptional practical skill and professional excellence. Pip Rowland has won 2 of these prestigious national awards — a significant achievement recognised across the UK farriery profession.',
  },
  {
    question: 'How often does my horse need shoeing?',
    answer: `Most horses require shoeing or trimming every 4 to 6 weeks, depending on their workload, hoof growth rate and individual needs. Competition horses or those in heavy work may need more frequent attention. ${BUSINESS.ownerFirstName} will assess your horse and recommend an appropriate schedule during your first visit.`,
  },
  {
    question: 'Do you cover emergency callouts?',
    answer: `Yes. ${BUSINESS.ownerFirstName} provides emergency callout services for urgent situations such as lost shoes, acute lameness or hoof injuries. Call ${BUSINESS.phone} as early as possible and every effort will be made to attend promptly.`,
  },
  {
    question: 'What areas do you serve?',
    answer: `${BUSINESS.ownerFirstName} covers ${BUSINESS.serviceAreas.join(', ')} and surrounding areas across Worcestershire. If you're unsure whether your yard falls within the service area, please get in touch and ${BUSINESS.ownerFirstName} will be happy to confirm.`,
  },
  {
    question: 'How do I book an appointment?',
    answer: `You can book by calling ${BUSINESS.phone}, messaging via WhatsApp, or completing the booking form on this page. ${BUSINESS.ownerFirstName} will confirm your appointment and provide any preparation guidance for your visit.`,
  },
  {
    question: 'What breeds and disciplines do you work with?',
    answer: `${BUSINESS.ownerFirstName} works with horses of all breeds and across all disciplines — from leisure ponies and riding club horses to competition animals in dressage, show jumping, eventing, hunting and driving. Each horse receives individualised care tailored to their conformation, workload and specific requirements.`,
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-xl bg-cream shadow-sm"
          >
            <button
              type="button"
              onClick={() => toggle(index)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-body font-semibold text-charcoal transition-colors hover:bg-mist/50"
              aria-expanded={isOpen}
            >
              <span>{faq.question}</span>
              <motion.svg
                className="h-5 w-5 shrink-0 text-forest"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }
                }
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </motion.svg>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { height: 'auto', opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { height: 'auto', opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.3, ease: 'easeInOut' }
                  }
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 font-body text-sm leading-relaxed text-charcoal/70">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
