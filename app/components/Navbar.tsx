'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { BUSINESS } from '../lib/constants';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/contact', label: 'Contact & Booking' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isHome = pathname === '/';

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || !isHome
          ? 'bg-forest shadow-lg'
          : 'bg-transparent'
      }`}
      initial={false}
      animate={{
        backgroundColor:
          scrolled || !isHome ? 'rgba(28, 58, 43, 1)' : 'rgba(28, 58, 43, 0)',
      }}
      transition={{ duration: 0.3 }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="font-display text-xl font-bold text-cream md:text-2xl"
        >
          Rowland Farriers
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`font-body text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-gold'
                      : 'text-cream/90 hover:text-gold'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href={BUSINESS.phoneTel}
              className="rounded-lg bg-gold px-4 py-2 font-body text-sm font-semibold text-forest transition-colors hover:bg-gold/90"
            >
              Call Now
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-cream md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {mobileOpen && (
        <motion.div
          className="border-t border-cream/10 bg-forest md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ul className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block rounded-lg px-4 py-3 font-body font-medium transition-colors ${
                      isActive
                        ? 'bg-forest/80 text-gold'
                        : 'text-cream hover:bg-cream/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2">
              <a
                href={BUSINESS.phoneTel}
                className="block rounded-lg bg-gold px-4 py-3 text-center font-body font-semibold text-forest"
              >
                Call {BUSINESS.phone}
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
