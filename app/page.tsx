import { HeroSection } from "@/components/hero-section";
import { RankingSection } from "@/components/ranking-section";
import { CtaSection, OnlineBookingSection } from "@/components/cta-section";
import { TrustSection } from "@/components/trust-section";
import { PhilosophySection } from "@/components/philosophy-section";
import { AboutSection } from "@/components/about-section";
import { ReviewsSection } from "@/components/reviews-section";
import { LocationSection } from "@/components/location-section";
import { ClosingSection } from "@/components/closing-section";
import { FAQSection } from "@/components/faq-section";
import { ClosingCTASection } from "@/components/closing-cta-section";
import { FooterSection } from "@/components/footer-section";
import { RecordingHomeJsonLd } from "@/components/schema-org";

// Serve prerendered HTML and regenerate it alongside the review data.
export const revalidate = 86400;

export default function Home() {
  return (
    <main>
      <RecordingHomeJsonLd />
      <HeroSection />
      <TrustSection />
      <CtaSection />
      <RankingSection />
      <ClosingSection />
      <AboutSection />
      <PhilosophySection />
      <ReviewsSection />
      <LocationSection />
      <OnlineBookingSection newTone />
      <FAQSection newTone />
      <ClosingCTASection />
      <FooterSection />
    </main>
  );
}
