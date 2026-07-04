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
  title: 'Rowland Farriers Ltd | Farrier in Evesham, Worcestershire',
  description:
    'Pip Rowland — winner of 2 national WCF prizes. Professional farriery serving Evesham, Pershore, Worcester and Worcestershire. Call +44 7922 456442.',
  keywords: [
    'farrier Evesham',
    'farrier Worcestershire',
    'farrier Pershore',
    'horse shoeing Worcester',
    'Rowland Farriers',
  ],
  openGraph: {
    title: 'Rowland Farriers Ltd | Evesham Farrier',
    description:
      'Award-winning farriery across Worcestershire. 2× national WCF prize winner, featured in the Evesham Observer.',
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
