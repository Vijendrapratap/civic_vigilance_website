import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import BlogIndexClient from "@/components/BlogIndexClient";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { ScrollProgressRule } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "The Civic Journal — Civic Vigilance",
  description:
    "Plain-language explainers, source audits, and civic field notes powered directly by the Civic Vigilance News Validator engine.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollProgressRule />
      <Navigation />
      <BlogIndexClient />
      <Footer />
      <BackToTop />
    </main>
  );
}
