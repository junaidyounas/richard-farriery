import Hero from './components/Hero';
import TrustBadges from './components/TrustBadges';
import Services from './components/Services';
import WhyRichard from './components/WhyRichard';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <Services />
      <WhyRichard />
      <Testimonials />
      <CTA />
    </>
  );
}
