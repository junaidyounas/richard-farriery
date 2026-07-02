import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RJP Farriery Ltd | DWCF Qualified Farrier in West Midlands',
  description:
    'Richard Phillips DWCF — professional, punctual farrier serving Bromsgrove, Birmingham, Worcestershire and surrounding areas. Call +44 7957 269113.',
  keywords: [
    'farrier West Midlands',
    'DWCF farrier',
    'farrier Bromsgrove',
    'horse shoeing Birmingham',
  ],
  openGraph: {
    title: 'RJP Farriery Ltd | DWCF Qualified Farrier',
    description:
      'Professional farriery across West Midlands. DWCF qualified, 5-star rated.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
