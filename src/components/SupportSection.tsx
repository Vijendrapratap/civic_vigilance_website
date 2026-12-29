"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, ShieldCheck, Server, Cpu, Map, Code2, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EditorialReveal } from "./MotionPrimitives";

const ALLOCATIONS = [
  {
    label: "AI News Engine & Cloud Hosting",
    pct: 45,
    color: "bg-emerald-civic",
    icon: Cpu,
    desc: "Trending-news ingestion, multi-source validation, and 24/7 API uptime.",
  },
  {
    label: "Maps, Geotagging & Storage",
    pct: 25,
    color: "bg-ink dark:bg-[#9DB0C6]",
    icon: Map,
    desc: "Evidence photo hosting, reverse geocoding, and municipal handle databases.",
  },
  {
    label: "App Engineering & Security",
    pct: 20,
    color: "bg-saffron-civic",
    icon: Code2,
    desc: "Anonymous reporting safety, offline sync, moderation, and mobile releases.",
  },
  {
    label: "Open Civic Data & Outreach",
    pct: 10,
    color: "bg-spin-red",
    icon: Server,
    desc: "Free community access, RWA pilots, and transparent public reporting.",
  },
];

const TIERS = {
  once: [
    { amount: "₹199", label: "Streetlamp Spark", impact: "Helps cover daily hosting & media storage." },
    { amount: "₹499", label: "Fact-Check Ally", impact: "Fuels AI validation for dozens of trending stories." },
    { amount: "₹1,499", label: "Civic Patron", impact: "Sustains authority-map updates & offline sync servers." },
  ],
  monthly: [
    { amount: "₹149/mo", label: "Neighbour", impact: "Keeps citizen reporting free & anonymous all year." },
    { amount: "₹399/mo", label: "News Guardian", impact: "Supports continuous bias-free trending news briefs." },
    { amount: "₹999/mo", label: "Founding Backer", impact: "Helps accelerate Android, iOS & News Validator launch." },
  ],
};

export default function SupportSection() {
  const [cadence, setCadence] = useState<"once" | "monthly">("monthly");
  const [selectedTier, setSelectedTier] = useState(1);

  const activeTiers = TIERS[cadence];
  const chosen = activeTiers[selectedTier] ?? activeTiers[0];

  const mailHref = `mailto:contact@civicvigilance.com?subject=${encodeURIComponent(
    `Supporting Civic Vigilance — ${chosen.label} (${chosen.amount})`
  )}&body=${encodeURIComponent(
    `Hi Civic Vigilance team,\n\nI would like to support the platform as a ${chosen.label} (${chosen.amount}, ${cadence}). Please share your official donation / UPI details.\n\nThank you!`
  )}`;

  return (
    <section
      id="support"
      className="relative py-24 md:py-32 bg-background border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Story + Bespoke Community Funding Illustration */}
          <div className="lg:col-span-6 space-y-6">
            <EditorialReveal>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-saffron-civic mb-3">
                <Heart className="h-3.5 w-3.5" />
                <span>Independent · Reader &amp; Citizen Funded</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.06]">
                No political sponsors.{" "}
                <span className="italic font-medium text-emerald-civic">
                  No rage-bait ads.
                </span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed max-w-[54ch]">
                The moment a civic platform relies on advertisers or partisan donors, it stops
                belonging to citizens. Community donations keep the servers live, the AI News
                Validator unbiased, and anonymous reporting free for everyone.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="rounded-sm border border-border bg-[#FAF9F5] p-3 shadow-[0_18px_45px_-28px_rgba(7,28,51,0.3)]">
                <div className="flex items-center justify-between px-1 pb-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                  <span>Fig. 04 — Citizen Supported</span>
                  <span className="text-[#0B8E6E]">100% Independent</span>
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[#FAF9F5]">
                  <Image
                    src="/story/panel_community.webp"
                    alt="Neighbors gathered together in a circle under a tree discussing and supporting community initiatives"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </EditorialReveal>

            {/* Trust promises */}
            <EditorialReveal delay={0.15}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {[
                  "Zero data brokering",
                  "No paid news placement",
                  "Public roadmap priority",
                ].map((promise) => (
                  <div
                    key={promise}
                    className="flex items-center gap-2 text-xs font-mono text-ink px-3 py-2.5 rounded-sm bg-surface border border-border"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-civic shrink-0" />
                    <span>{promise}</span>
                  </div>
                ))}
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Interactive Donation Tier Card + Transparent Cost Breakdown */}
          <div className="lg:col-span-6 space-y-6">
            <EditorialReveal delay={0.1}>
              <div className="rounded-sm bg-surface-elevated border border-border p-6 sm:p-8 shadow-[0_18px_50px_-30px_rgba(7,28,51,0.3)]">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-dashed border-border">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-civic block">
                      Keep Civic Vigilance Running
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-ink mt-0.5">
                      Back the platform
                    </h3>
                  </div>

                  {/* Cadence toggle */}
                  <div className="inline-flex rounded-sm border border-border bg-surface p-0.5">
                    {(["monthly", "once"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setCadence(mode);
                          setSelectedTier(1);
                        }}
                        className={`px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.08em] rounded-[2px] transition-colors cursor-pointer ${
                          cadence === mode
                            ? "bg-ink text-background dark:bg-emerald-civic dark:text-[#030B18]"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {mode === "monthly" ? "Monthly" : "One-time"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tier selector */}
                <div className="space-y-2.5 mb-6">
                  {activeTiers.map((tier, idx) => {
                    const active = idx === selectedTier;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        onClick={() => setSelectedTier(idx)}
                        className={`w-full p-4 rounded-sm border text-left flex items-center justify-between gap-4 transition-all cursor-pointer ${
                          active
                            ? "border-emerald-civic bg-emerald-civic/[0.06]"
                            : "border-border bg-background/50 hover:border-ink/30"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={`h-3.5 w-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                active ? "border-emerald-civic" : "border-ink-muted/50"
                              }`}
                            >
                              {active && (
                                <span className="h-2 w-2 rounded-full bg-emerald-civic" />
                              )}
                            </span>
                            <span className="font-serif text-lg font-bold text-ink">
                              {tier.label}
                            </span>
                          </div>
                          <p className="mt-1 pl-5.5 text-xs sm:text-sm text-ink-muted">
                            {tier.impact}
                          </p>
                        </div>
                        <span className="font-mono text-base font-semibold text-ink shrink-0">
                          {tier.amount}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <a
                  href={mailHref}
                  className="w-full h-12 rounded-sm bg-emerald-civic text-white dark:text-[#030B18] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-92 transition-opacity"
                >
                  <Heart className="h-4 w-4" />
                  Support as {chosen.label} ({chosen.amount})
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <p className="mt-3 text-center font-mono text-[11px] text-ink-muted flex items-center justify-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-civic" />
                  Direct online checkout coming soon · Request verified UPI / bank details via email
                </p>
              </div>
            </EditorialReveal>

            {/* Transparent allocation ledger */}
            <EditorialReveal delay={0.18}>
              <div className="rounded-sm border border-border bg-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-semibold">
                    Where every rupee goes
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.1em]">
                    Target Cost Allocation
                  </span>
                </div>

                {/* Stacked bar */}
                <div className="h-3 w-full rounded-full overflow-hidden flex gap-0.5 bg-border mb-5">
                  {ALLOCATIONS.map((item) => (
                    <div
                      key={item.label}
                      className={`${item.color} h-full`}
                      style={{ width: `${item.pct}%` }}
                      title={`${item.label}: ${item.pct}%`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ALLOCATIONS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-2.5">
                        <span
                          className={`mt-1 h-2.5 w-2.5 rounded-full shrink-0 ${item.color}`}
                          aria-hidden="true"
                        />
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                            <Icon className="h-3.5 w-3.5 text-ink-muted" />
                            {item.label} ({item.pct}%)
                          </div>
                          <p className="text-[11px] text-ink-muted leading-snug mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
