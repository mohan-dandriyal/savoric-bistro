import BlockView, { Marquee } from "@/components/common/Blocks";
import { home, whyChooseUs } from "@/components/common/restaurant-content";
import HomeBookingSection from "@/components/sections/home/HomeBookingSection";
import HomeGallerySection from "@/components/sections/home/HomeGallerySection";
import HomeHeroSection from "@/components/sections/home/HomeHeroSection";
import HomeJournalSection from "@/components/sections/home/HomeJournalSection";
import { HomeChefsSection, HomeReviewsSection, HomeStatsSection } from "@/components/sections/home/HomePeopleSections";
import { HomeExperiencesSection, HomeMenuCardSection, HomeSignatureSection } from "@/components/sections/home/HomeMenuSections";
import HomeStorySection from "@/components/sections/home/HomeStorySection";

export default function Home() {
  return (
    <>
      <HomeHeroSection />
      <HomeStorySection />
      <Marquee words={home.marquee} />
      <HomeSignatureSection />
      <BlockView block={whyChooseUs} />
      <HomeExperiencesSection />
      <HomeMenuCardSection />
      <BlockView block={{ ...home.quote, kind: "quote" }} />
      <HomeChefsSection />
      <HomeStatsSection />
      <HomeReviewsSection />
      <HomeGallerySection />
      <HomeJournalSection />
      <HomeBookingSection />
    </>
  );
}
