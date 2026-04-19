import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import FeaturedTours from '../components/FeaturedTours';
import BanaHillsBanner from '../components/BanaHillsBanner';
import ReadySection from '../components/ReadySection';
import Partners from '../components/Partners';
import TestimonialsSection from '../components/TestimonialsSection';
import Gallery from '../components/Gallery';

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <FeaturedTours />
      <BanaHillsBanner />
      <ReadySection />
      <Partners />
      <TestimonialsSection />
      <Gallery />
    </main>
  );
}
