import { Hero } from './home-sections/Hero';
import { QuickSearch } from './home-sections/QuickSearch';
import { TrustBanner } from './home-sections/TrustBanner';
import { AboutFounder } from './home-sections/AboutFounder';
import { FeaturedListings } from './home-sections/FeaturedListings';
import { LocalityRail } from './home-sections/LocalityRail';
import { WhyChooseUs } from './home-sections/WhyChooseUs';
import { ReviewsCarousel } from './home-sections/ReviewsCarousel';
import { FinalCTA } from './home-sections/FinalCTA';

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <QuickSearch />
      <TrustBanner />
      <AboutFounder />
      <FeaturedListings />
      <LocalityRail />
      <WhyChooseUs />
      <ReviewsCarousel />
      <FinalCTA />
    </main>
  );
}