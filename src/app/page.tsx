import HeroSlideshow from "@/components/home/HeroSlideshow";
import FeaturedShoots from "@/components/home/FeaturedShoots";
import LatestFilms from "@/components/home/LatestFilms";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import AwardsSection from "@/components/home/AwardsSection";
import FAQSection from "@/components/home/FAQSection";
import BookingCTA from "@/components/home/BookingCTA";
import { getProjects } from "@/actions/portfolio";
import {
  getSiteSettings,
  getHeroSlides,
  getFAQs,
  getAwards,
  getMovies,
  getTestimonials,
} from "@/actions/settings";

export default async function HomePage() {
  const [
    { data: featuredProjects },
    settings,
    heroSlides,
    faqs,
    awards,
    { data: movies },
    { data: testimonials },
  ] = await Promise.all([
    getProjects({ featured: true, published: true, limit: 6 }),
    getSiteSettings(),
    getHeroSlides(),
    getFAQs(),
    getAwards(),
    getMovies({ published: true }),
    getTestimonials({ approved: true, featured: true }),
  ]);

  return (
    <>
      <HeroSlideshow slides={heroSlides} settings={settings} />
      <FeaturedShoots projects={featuredProjects || []} settings={settings} />
      <LatestFilms movies={movies || []} settings={settings} />
      <TestimonialsSection testimonials={testimonials || []} settings={settings} />
      <AwardsSection awards={awards} settings={settings} />
      <FAQSection faqs={faqs} settings={settings} />
      <BookingCTA settings={settings} />
    </>
  );
}
