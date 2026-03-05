import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { DigitalThreadSection } from "@/components/DigitalThreadSection";
import { ReferencesSection } from "@/components/ReferencesSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <SolutionsSection />
      <DigitalThreadSection />
      <ReferencesSection />
      <AboutSection />
      <ContactCTA />
      <Footer />
    </main>
  );
}
