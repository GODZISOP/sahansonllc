import { WholesalePreloader } from "@/components/motion/WholesalePreloader";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollGradientReveal } from "@/components/ui/scroll-gradient-reveal";
import { WholesaleScatterServices } from "@/components/sections/WholesaleScatterServices";
import { WholesaleCatalogGrid } from "@/components/sections/WholesaleCatalogGrid";
import { WholesaleVideoPhoneSection } from "@/components/sections/WholesaleVideoPhoneSection";
import { WholesaleEngineShrinkSection } from "@/components/sections/WholesaleEngineShrinkSection";
import { WholesaleFaqSection } from "@/components/sections/WholesaleFaqSection";
import { WholesaleContactSection } from "@/components/sections/WholesaleContactSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="flex flex-1 flex-col">
        {/* Curved-Path Typography Preloader (Amazon Wholesale Word Cycle) */}
        <WholesalePreloader />

        {/* Section 1: Carbon Daylight & Signal Amber Hero with Scroll-Driven Hand & 3D Text */}
        <HeroSection />

        {/* Section 2: WebGL Rising Amber-to-Obsidian Gradient Reveal */}
        <ScrollGradientReveal
          beforeColor="#F6F7F9"
          gradient={["#FDE6CF", "#FFB15E", "#FF7A00", "#A63F00", "#1E120C"]}
          afterColor="#090B10"
          scrollLength={2.2}
          waveHeight={0.62}
          waveWidth={0.28}
          wavePosition={0.5}
          softness={0.38}
          grain={4}
          smoothness={0.12}
          beforeText="From Brand Approval"
          beforeText2="to High-Velocity FBA"
          beforeTextColor="#0E1117"
          beforeTextColor2="rgba(14, 17, 23, 0.46)"
          afterText="Explore Our Winning"
          afterText2="Wholesale Services"
          afterTextColor="#F8FAFC"
          afterTextColor2="rgba(255, 138, 30, 0.9)"
          fontSize={60}
          tabletFontSize={46}
          phoneFontSize={32}
          label="Amazon Wholesale transition reveal"
          className="z-20"
        />

        {/* Section 3: Interactive Elastic WebGL Amazon Wholesale Services */}
        <WholesaleScatterServices />

        {/* Section 4: Scroll-Rotating Tilted Catalog Cards + Full-Screen Expansion */}
        <WholesaleCatalogGrid />

        {/* Section 5: Nationwide USA Operations (3 iPhones + 7 Hubs Auto-Carousel) */}
        <WholesaleVideoPhoneSection />

        {/* Section 6: Full-Bleed Dark+Amber Engine Shrinking Into Porcelain Frame -> FAQs */}
        <WholesaleEngineShrinkSection />

        {/* Section 7: Amazon Wholesale FAQs (Rises smoothly over shrinking Engine section) */}
        <WholesaleFaqSection />

        {/* Section 8: Direct Wholesale Contact & Onboarding Form */}
        <WholesaleContactSection />
      </main>

      <Footer />
    </div>
  );
}
