import { HeroSection } from "@/components/home/hero-section";
import { ServicesSection } from "@/components/home/services-section";
import { PortfolioHighlight } from "@/components/home/portfolio-highlight";
import { CtaSection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PortfolioHighlight />
      <CtaSection />
    </>
  );
}
