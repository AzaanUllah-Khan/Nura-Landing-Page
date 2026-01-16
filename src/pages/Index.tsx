import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ReviewsMarquee } from '@/components/sections/ReviewsMarquee';
import { TrustBadgesSection } from '@/components/sections/TrustBadgesSection';
import { BestSellersSection } from '@/components/sections/BestSellersSection';
import { NewArrivalsSection } from '@/components/sections/NewArrivalsSection';
import { CollectionsSection } from '@/components/sections/CollectionsSection';
import { WhyUsSection } from '@/components/sections/WhyUsSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { EducationalSection } from '@/components/sections/EducationalSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <ReviewsMarquee />
        <TrustBadgesSection />
        <BestSellersSection />
        <NewArrivalsSection />
        <CollectionsSection />
        <WhyUsSection />
        <ReviewsSection />
        <EducationalSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
