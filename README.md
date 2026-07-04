# Rowland Farriers Ltd

Professional website for **Rowland Farriers Ltd** — Pip Rowland, winner of 2 national Worshipful Company of Farriers prizes, serving Evesham and Worcestershire.

## Tech Stack

- **Next.js 15** with App Router (`/app` directory)
- **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **next/font** — Playfair Display (headings) & Inter (body)
- **next/image** for optimised images
- **ESLint** + **Prettier** configured

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Linting & Formatting

```bash
npm run lint
npm run format
```

## Project Structure

```
/app
  layout.tsx          → Root layout, fonts, metadata
  page.tsx            → Home page
  /contact
    page.tsx          → Contact & Booking page
  /components
    Navbar.tsx        → Sticky nav with mobile hamburger menu
    Hero.tsx          → Full-screen hero section
    Services.tsx      → Services grid
    TrustBadges.tsx   → WCF prizes, press feature, coverage area
    WhyRichard.tsx    → USP section
    Testimonials.tsx  → Awards & press highlight
    CTA.tsx           → Call-to-action banner
    Footer.tsx        → Phone, location, copyright
    ContactForm.tsx   → Booking form with validation
    FAQ.tsx           → Accordion FAQ component
    WhatsAppButton.tsx → Floating WhatsApp button
    PlaceholderImage.tsx → Image placeholder with SVG fallback
/public
  /images             → Placeholder image slots
```

## Pages

| Route     | Description                              |
| --------- | ---------------------------------------- |
| `/`       | Home — hero, services, testimonials, CTA |
| `/contact`| Contact & booking form, FAQ, service area|

## Contact Form

The booking form validates input client-side and submits via `mailto:` link. To use [Formspree](https://formspree.io) instead, update the `handleSubmit` function in `app/components/ContactForm.tsx` with your Formspree endpoint.

## Customisation

- **Images**: Replace placeholder divs by passing a `src` prop to `PlaceholderImage` components, or add images to `/public/images`.
- **Colours & fonts**: Defined in `tailwind.config.ts`.
- **Business details**: Centralised in `app/lib/constants.ts`.

## Licence

Private — © Rowland Farriers Ltd
