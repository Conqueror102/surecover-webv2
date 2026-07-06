import { Hero } from "@/features/marketing/hero/Hero";
import { CrossBorderSection } from "@/features/marketing/network/CrossBorderSection";
import { ConditionsSection } from "@/features/marketing/conditions/ConditionsSection";
import { ManagesSection } from "@/features/marketing/manages/ManagesSection";
import { HowItWorksSection } from "@/features/marketing/how-it-works/HowItWorksSection";
import { FindDoctorSection } from "@/features/marketing/find-doctor/FindDoctorSection";
import { ReviewsSection } from "@/features/marketing/reviews/ReviewsSection";
import { AboutSection } from "@/features/marketing/about/AboutSection";
import { FaqSection } from "@/features/marketing/faq/FaqSection";
import { ContactSection } from "@/features/marketing/contact/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <CrossBorderSection />
      <ConditionsSection />
      <ManagesSection />
      <HowItWorksSection />
      <FindDoctorSection />
      <ReviewsSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
