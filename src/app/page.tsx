import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import {
  PortfolioBanner,
  PortfolioPreview,
} from "@/components/sections/portfolio-preview";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { StatsSection } from "@/components/sections/stats-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioPreview />
      <PortfolioBanner />
      <ProcessSection />
      <StatsSection />
      <ContactSection />
    </>
  );
}
