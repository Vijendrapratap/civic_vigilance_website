import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import NewsValidatorExplorer from "@/components/NewsValidatorExplorer";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { ScrollProgressRule } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "News Validator — Civic Vigilance",
  description:
    "Automatic trending news validation: collect every source, validate sources and claims, expose market bias & opinion, and read a plain, short neutral brief.",
};

export default function NewsValidatorPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollProgressRule />
      <Navigation />
      <NewsValidatorExplorer />
      <Footer />
      <BackToTop />
    </main>
  );
}
