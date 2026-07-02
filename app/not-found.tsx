import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-cream px-4 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-forest">
        <svg
          className="h-12 w-12 text-gold"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.031.1-1.422.404a.75.75 0 01-.298.298c-.304.391-.501.859-.404 1.422A6 6 0 1121.75 8.25z"
          />
        </svg>
      </div>
      <h1 className="font-display text-4xl font-bold text-charcoal md:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md font-body text-lg text-charcoal/70">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. Perhaps
        you&apos;d like to return home or get in touch to book a visit.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/"
          className="rounded-lg bg-forest px-6 py-3 font-body font-semibold text-cream transition-colors hover:bg-forest/90"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border-2 border-forest px-6 py-3 font-body font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
