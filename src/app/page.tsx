import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import FeaturedProducts from '@/components/FeaturedProducts';
import PromoBanner from '@/components/PromoBanner';
import TestimonialsSection from '@/components/TestimonialsSection';
import NewsletterSection from '@/components/NewsletterSection';

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <HeroSection />

      <CategoriesSection />

      <FeaturedProducts />

      <PromoBanner />

      <TestimonialsSection />

      <NewsletterSection />
    </div>
  );
}
