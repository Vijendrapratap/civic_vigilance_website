import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TheoryOfChangeSection from "@/components/TheoryOfChangeSection";
import AmplifySection from "@/components/AmplifySection";
import AppLaunchSection from "@/components/AppLaunchSection";
import NewsValidatorShowcase from "@/components/NewsValidatorShowcase";
import JournalTeaserSection from "@/components/JournalTeaserSection";
import SupportSection from "@/components/SupportSection";
import RoadmapSection from "@/components/RoadmapSection";
import BrandArchiveStrip from "@/components/BrandArchiveStrip";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { ScrollProgressRule } from "@/components/MotionPrimitives";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollProgressRule />
      <Navigation />
      <div id="home">
        <HeroSection />
      </div>
      <TheoryOfChangeSection />
      <AmplifySection />
      <AppLaunchSection />
      <NewsValidatorShowcase />
      <JournalTeaserSection />
      <SupportSection />
      <RoadmapSection />
      <BrandArchiveStrip />
      <Footer />
      <BackToTop />
    </main>
  );
}
