"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Megaphone, Newspaper, ShieldCheck, Radio, Heart, EyeOff } from "lucide-react";
import { GooglePlayBadge } from "./GooglePlayBadge";
import { ParallaxFrame } from "./MotionPrimitives";

const PILLARS = [
  { icon: EyeOff, label: "Anonymous reporting in <60s" },
  { icon: Megaphone, label: "Auto-tag authorities on X & social" },
  { icon: Radio, label: "AI-validated trending news briefs" },
  { icon: Heart, label: "Independent & community-funded" },
];

export default function HeroSection() {
  return (
    <section className="relative pt-24 pb-12 md:pt-28 md:pb-20 bg-topo-paper overflow-x-clip border-b border-border">
      {/* Subtle topographic contour lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35] dark:opacity-[0.18]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-60 560 C 220 470, 440 650, 760 490 S 1220 260, 1500 320"
          fill="none"
          stroke="var(--emerald-civic)"
          strokeWidth="1.25"
          strokeDasharray="6 8"
        />
        <path
          d="M-100 180 C 280 280, 560 40, 880 180 S 1300 120, 1520 60"
          fill="none"
          stroke="var(--ink)"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Broadsheet dispatch strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 border-b border-border font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-civic" />
            Civic Amplification &amp; Neutral News
          </span>
          <span className="hidden md:inline">
            Powered by citizens · Zero ads · Zero partisan sponsors
          </span>
          <span className="text-saffron-civic font-medium">The People&apos;s Voice</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left: Bold SaaS positioning directly from founder's vision doc */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-emerald-civic mb-4">
              Where collective voice meets verified facts
            </p>

            <h1 className="font-serif text-[2.65rem] leading-[1.03] sm:text-6xl lg:text-[4.15rem] font-bold tracking-[-0.02em] text-ink">
              We don&apos;t fix potholes.
              <br />
              <span className="italic font-medium text-emerald-civic">
                We make them impossible to ignore.
              </span>
            </h1>

            <p className="mt-6 max-w-[50ch] text-base sm:text-lg leading-relaxed text-ink-muted">
              Civic Vigilance turns ignored street problems into public, evidence-backed
              social pressure that tags governing authorities directly — and cuts through
              trending news bias with plain, source-validated briefs.
            </p>

            {/* Dual-product SaaS entry cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl">
              <Link
                href="/#amplify"
                className="group flex flex-col justify-between p-5 rounded-sm bg-surface-elevated border border-border hover:border-emerald-civic transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    Pillar 01
                  </span>
                  <Megaphone className="h-4 w-4 text-emerald-civic" />
                </div>
                <div>
                  <div className="font-serif text-xl font-bold text-ink group-hover:text-emerald-civic transition-colors">
                    Amplify a street issue
                  </div>
                  <p className="mt-1 text-sm text-ink-muted leading-snug">
                    Snap with GPS, stay anonymous, and auto-tag authorities on social media.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink group-hover:text-emerald-civic">
                  Try tag builder <ArrowDownRight className="h-3.5 w-3.5" />
                </span>
              </Link>

              <Link
                href="/news-validator"
                className="group flex flex-col justify-between p-5 rounded-sm bg-ink text-background dark:bg-surface-elevated dark:text-foreground border border-ink dark:border-emerald-civic/45 hover:border-saffron-civic transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic">
                    Pillar 02 · New Page
                  </span>
                  <Newspaper className="h-4 w-4 text-saffron-civic" />
                </div>
                <div>
                  <div className="font-serif text-xl font-bold">
                    Trending News Validator
                  </div>
                  <p className="mt-1 text-sm opacity-80 leading-snug">
                    Top trending stories checked across sources — zero opinion, plain facts.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-saffron-civic">
                  Open News Desk <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <GooglePlayBadge compact />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                <Link
                  href="/#support"
                  className="inline-flex items-center gap-1.5 hover:text-emerald-civic transition-colors underline decoration-dashed underline-offset-4"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-civic" />
                  Free &amp; ad-free
                </Link>
                <Link
                  href="/blog"
                  className="hover:text-emerald-civic transition-colors"
                >
                  Read Journal →
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Official brand street-scene illustration with subtle parallax */}
          <div className="lg:col-span-6 relative pt-2">
            <ParallaxFrame offset={16}>
            <div className="relative rounded-sm border border-border bg-[#FAF9F5] p-2.5 sm:p-3 shadow-[0_22px_60px_-28px_rgba(7,28,51,0.38)]">
              <div className="flex items-center justify-between gap-2 pl-1 pr-14 pb-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                <span className="truncate">Fig. 01 — Field Report</span>
                <span className="text-[#0B8E6E] shrink-0">● Hamara Shahar</span>
              </div>

              <div className="relative overflow-hidden rounded-[2px] aspect-[1254/722] bg-[#FAF9F5]">
                <Image
                  src="/brand/civic-street-scene.webp"
                  alt="Citizens photographing a street pothole while a Civic Vigilance pin marks the spot and a dashed arc confirms verification"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-bottom"
                />
              </div>

              <div className="mt-2.5 pt-2 border-t border-[#071C33]/12 flex items-center justify-between gap-2 text-[11px] font-mono text-[#4A5B6E]">
                <span>&ldquo;Hamara Shahar, Hamari Zimmedari&rdquo;</span>
                <span className="shrink-0 text-[#071C33] font-medium">
                  Snap → Tag → Amplify
                </span>
              </div>
            </div>

            {/* Clean static seal */}
            <div className="hidden sm:flex absolute -top-5 -right-4 h-16 w-16 rounded-full bg-[#FAF9F5] border border-border shadow-md items-center justify-center p-2">
              <Image
                src="/brand/civic-icon-color.png"
                alt="Civic Vigilance emblem"
                width={48}
                height={48}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Clean companion editorial callout sitting cleanly below the frame */}
            <div className="mt-3 flex items-center gap-3 bg-surface-elevated border border-border rounded-sm p-2.5 pr-4 shadow-[0_14px_30px_-22px_rgba(7,28,51,0.3)]">
              <div className="relative h-11 w-11 rounded-[2px] overflow-hidden shrink-0">
                <Image
                  src="/story/panel_megaphone.webp"
                  alt="Public social tagging illustration"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="leading-tight">
                <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-civic">
                  Why Social Media?
                </div>
                <div className="text-xs font-semibold text-ink">
                  Authorities respond where everyone watches
                </div>
              </div>
            </div>
            </ParallaxFrame>
          </div>
        </div>

        {/* Capability strip */}
        <div className="mt-14 pt-6 border-t border-border grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-2.5 text-sm text-ink">
                <span className="h-8 w-8 rounded-sm bg-emerald-civic/12 text-emerald-civic flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-medium leading-snug">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
