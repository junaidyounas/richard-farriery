import type { Metadata } from 'next';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import { BUSINESS } from '../lib/constants';

export const metadata: Metadata = {
  title: `Book a Visit | ${BUSINESS.name}`,
  description:
    `Book a farriery visit with ${BUSINESS.owner}. Serving Evesham, Pershore, Worcester and surrounding Worcestershire.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest px-4 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-3xl font-bold text-cream md:text-5xl">
            Book a Visit or Get in Touch
          </h1>
          <p className="mt-4 font-body text-lg text-cream/80">
            Fill in the form below or call {BUSINESS.ownerFirstName} directly.
            Award-winning farriery across Worcestershire.
          </p>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          <aside className="space-y-8">
            <div className="rounded-2xl bg-mist p-6">
              <h2 className="font-display text-xl font-bold text-charcoal">
                Contact Information
              </h2>
              <ul className="mt-4 space-y-4 font-body text-charcoal/80">
                <li>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-forest">
                    Phone
                  </span>
                  <a
                    href={BUSINESS.phoneTel}
                    className="text-lg font-semibold text-leather hover:underline"
                  >
                    {BUSINESS.phone}
                  </a>
                </li>
                <li>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-forest">
                    WhatsApp
                  </span>
                  <a
                    href={BUSINESS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-semibold text-[#25D366] hover:underline"
                  >
                    Message on WhatsApp
                  </a>
                </li>
                <li>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-forest">
                    Location
                  </span>
                  <span>{BUSINESS.location}</span>
                </li>
                <li>
                  <span className="block text-sm font-semibold uppercase tracking-wide text-forest">
                    Working Hours
                  </span>
                  <span>{BUSINESS.workingHours}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-forest p-6 text-cream">
              <h2 className="font-display text-xl font-bold">Service Area</h2>
              <p className="mt-2 font-body text-sm text-cream/70">
                {BUSINESS.ownerFirstName} covers the following areas and surrounding counties:
              </p>
              <ul className="mt-4 space-y-2">
                {BUSINESS.serviceAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 font-body text-cream"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-gold"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-mist px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center font-display text-3xl font-bold text-charcoal">
            Frequently Asked Questions
          </h2>
          <FAQ />
        </div>
      </section>
    </>
  );
}
