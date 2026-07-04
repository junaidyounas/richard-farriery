import Link from 'next/link';
import { BUSINESS } from '../lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal px-4 py-12 text-cream">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-xl font-bold">{BUSINESS.name}</h3>
            <p className="mt-2 font-body text-sm text-cream/70">
              {BUSINESS.owner}
            </p>
            <p className="mt-1 font-body text-sm text-gold">
              {BUSINESS.qualificationShort}
            </p>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wide text-cream/50">
              Contact
            </h4>
            <ul className="mt-3 space-y-2 font-body text-sm">
              <li>
                <a
                  href={BUSINESS.phoneTel}
                  className="text-cream hover:text-gold transition-colors"
                >
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="text-cream/70">{BUSINESS.location}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold uppercase tracking-wide text-cream/50">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2 font-body text-sm">
              <li>
                <Link
                  href="/"
                  className="text-cream/70 hover:text-gold transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-cream/70 hover:text-gold transition-colors"
                >
                  Contact & Booking
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 text-center">
          <p className="font-body text-xs text-cream/50">
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
