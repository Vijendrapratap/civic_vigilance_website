"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";
import { EditorialReveal, EngineTicker, LiveBeacon } from "./MotionPrimitives";

const ENGINE_STEPS = [
  { num: "01", title: "Track top trending news", desc: "Monitors the stories everyone is already debating across feeds & headlines." },
  { num: "02", title: "Collect every source", desc: "Pulls primary documents, official notices, wires, local beats & social threads." },
  { num: "03", title: "Validate each source", desc: "Checks origin, track record, ownership context & primary-vs-secondary link." },
  { num: "04", title: "Validate the news claim", desc: "Cross-checks dates, numbers, and quotes before anything is treated as fact." },
  { num: "05", title: "Show market bias & opinion", desc: "Exposes the emotional framing and competing narratives dominating the feed." },
  { num: "06", title: "Publish plain, short brief", desc: "Delivers one calm, bias-free summary anyone can understand in 30 seconds." },
];

export default function NewsValidatorShowcase() {
  return (
    <section
      id="news-validator"
      className="relative pb-24 md:pb-32 bg-[#030B18] text-[#F4F6FA] border-b border-white/10 overflow-x-clip"
    >
      {/* Continuous live engine ticker */}
      <EngineTicker
        items={[
          "01 Detect top trending news",
          "02 Collect all sources",
          "03 Validate source origin",
          "04 Cross-check news claims",
          "05 Expose market bias & opinion",
          "06 Publish plain 30s brief",
          "07 Archive to Civic Journal",
        ]}
      />

      {/* Subtle contour grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(42,211,143,0.35) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 md:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left: Bold standalone positioning */}
          <EditorialReveal className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
              <LiveBeacon color="bg-[#F5A623]" />
              <span>Pillar 02 · Separate Flagship Engine · In Build</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.02em] leading-[1.05]">
              Trending news,{" "}
              <span className="italic font-medium text-[#2AD38F]">
                stripped of spin.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#B5C4D8] leading-relaxed max-w-[52ch]">
              You shouldn&apos;t have to paste links or chase five articles just to learn what
              actually happened. Our automated News Validator picks up the{" "}
              <strong className="text-white font-semibold">top trending news</strong>,
              validates both the sources and the claim, reveals{" "}
              <strong className="text-white font-semibold">market bias &amp; opinion</strong>,
              and writes a short, plain-language brief.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/news-validator"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-sm bg-[#2AD38F] text-[#030B18] text-sm font-semibold hover:opacity-92 transition-opacity"
              >
                Explore the News Validator
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 h-12 px-5 rounded-sm border border-white/20 text-[#F4F6FA] text-sm font-medium hover:border-[#2AD38F] hover:text-[#2AD38F] transition-colors"
              >
                Read the Journal
              </Link>
            </div>
          </EditorialReveal>

          {/* Right: Editorial magnifying-glass illustration + contrast teaser card */}
          <EditorialReveal delay={0.12} className="lg:col-span-6 space-y-5">
            <div className="rounded-sm border border-white/15 bg-[#081629] p-3">
              <div className="flex items-center justify-between px-1 pb-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#9DB0C6]">
                <span>Fig. 03 — The Neutral Lens</span>
                <span className="text-[#2AD38F]">No User Links Required</span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
                <Image
                  src="/story/panel_news_lens.webp"
                  alt="Magnifying lens revealing the clear bridge structure behind dense newsprint columns"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Tiny before/after contrast teaser */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-sm border border-[#F07160]/35 bg-[#F07160]/10">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F07160] mb-1.5">
                  <AlertTriangle className="h-3.5 w-3.5" /> Market Bias Detected
                </div>
                <p className="text-xs text-[#E6ECF4] leading-relaxed italic">
                  &ldquo;Water bills to jump 300% from Monday — families looted overnight!&rdquo;
                </p>
              </div>
              <div className="p-4 rounded-sm border border-[#2AD38F]/35 bg-[#2AD38F]/10">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#2AD38F] mb-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Plain 30s Brief
                </div>
                <p className="text-xs text-[#E6ECF4] leading-relaxed">
                  Draft targets commercial bulk users only. Domestic slabs under 20 KL stay unchanged.
                </p>
              </div>
            </div>
          </EditorialReveal>
        </div>

        {/* 6-Stage Automatic Engine Strip */}
        <div className="pt-10 border-t border-white/12">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9DB0C6] inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-[#F5A623]" />
              Automatic 6-Step Validation Pipeline
            </span>
            <Link
              href="/news-validator"
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2AD38F] hover:underline underline-offset-4"
            >
              See interactive demo →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {ENGINE_STEPS.map((step, idx) => (
              <EditorialReveal key={step.num} delay={idx * 0.05}>
                <div className="h-full border-t border-dashed border-white/25 pt-4">
                  <span className="font-serif text-3xl font-bold text-[#2AD38F] leading-none">
                    {step.num}
                  </span>
                  <h3 className="mt-2 font-serif text-base font-bold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#9DB0C6] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
