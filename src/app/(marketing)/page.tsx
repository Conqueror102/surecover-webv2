import { Hero } from "@/features/marketing/hero/Hero";
import { WaitlistSection } from "@/features/marketing/waitlist/WaitlistSection";
import { CrossBorderSection } from "@/features/marketing/network/CrossBorderSection";
import { ManagesSection } from "@/features/marketing/manages/ManagesSection";
import { HowItWorksSection } from "@/features/marketing/how-it-works/HowItWorksSection";
import { FindDoctorSection } from "@/features/marketing/find-doctor/FindDoctorSection";
import { AboutSection } from "@/features/marketing/about/AboutSection";
import { FaqSection } from "@/features/marketing/faq/FaqSection";
import { ContactSection } from "@/features/marketing/contact/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <CrossBorderSection />
      <ManagesSection />
      <WaitlistSection />
      <HowItWorksSection />
      <FindDoctorSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
