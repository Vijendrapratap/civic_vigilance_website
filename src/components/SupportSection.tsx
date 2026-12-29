"use client";

import Image from "next/image";
import { Heart, ShieldCheck, Server, Cpu, Map, Code2, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EditorialReveal } from "./MotionPrimitives";

const ALLOCATIONS = [
  {
    label: "AI News & Blog Engine",
    pct: 45,
    color: "bg-emerald-civic",
    icon: Cpu,
    desc: "Trending-news detection, source validation, neutral briefs, and journal publishing.",
  },
  {
    label: "Maps, Geotagging & Storage",
    pct: 25,
    color: "bg-ink dark:bg-[#9DB0C6]",
    icon: Map,
    desc: "Evidence photo hosting, reverse geocoding, and municipal handle directories.",
  },
  {
    label: "Mobile App & Security",
    pct: 20,
    color: "bg-saffron-civic",
    icon: Code2,
    desc: "Google Play release, anonymous reporting safety, offline sync, and moderation.",
  },
  {
    label: "Open Civic Data & Outreach",
    pct: 10,
    color: "bg-spin-red",
    icon: Server,
    desc: "Free community access, RWA pilots, and public transparency reporting.",
  },
];

export default function SupportSection() {
  const mailHref =
    "mailto:contact@civicvigilance.com?subject=Supporting%20Civic%20Vigilance&body=Hi%20Civic%20Vigilance%20team%2C%0A%0AI%20would%20like%20to%20make%20a%20voluntary%20community%20contribution%20to%20help%20keep%20the%20app%20and%20News%20Validator%20running.%20Please%20share%20your%20official%20UPI%20or%20bank%20details.%0A%0AThank%20you!";

  return (
    <section
      id="support"
      className="relative py-24 md:py-32 bg-background border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Story + Community Illustration */}
          <div className="lg:col-span-6 space-y-6">
            <EditorialReveal>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-saffron-civic mb-3">
                <Heart className="h-3.5 w-3.5" />
                <span>Independent · Free Forever · Community Funded</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.06]">
                No political sponsors.{" "}
                <span className="italic font-medium text-emerald-civic">
                  No rage-bait ads.
                </span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed max-w-[54ch]">
                Civic Vigilance has no pricing plans, no paywalls, and no paid news
                placement. Any voluntary contribution — big or small — goes directly
                toward keeping the app, servers, and neutral News Validator online for
                everyone.
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.1}>
              <div className="rounded-sm border border-border bg-[#FAF9F5] p-3 shadow-[0_18px_45px_-28px_rgba(7,28,51,0.3)]">
                <div className="flex items-center justify-between px-1 pb-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#4A5B6E]">
                  <span>Fig. 04 — Citizen Supported</span>
                  <span className="text-[#0B8E6E]">Zero Pricing Tiers</span>
                </div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#FAF9F5]">
                  <Image
                    src="/story/panel_community.webp"
                    alt="Neighbors gathered together in a circle supporting community initiatives"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Open Contribution Card + Allocation Ledger (ZERO pricing tiers) */}
          <div className="lg:col-span-6 space-y-6">
            <EditorialReveal delay={0.08}>
              <div className="rounded-sm bg-surface-elevated border border-border p-6 sm:p-8 shadow-[0_18px_50px_-30px_rgba(7,28,51,0.3)] space-y-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-civic block">
                    Voluntary Community Donation
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink mt-1">
                    Keep the lights on — give whatever feels right.
                  </h3>
                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                    Every feature remains free for citizens, students, journalists, and
                    resident groups. Whether you contribute once or simply share the
                    platform with neighbours, it keeps independent civic tech alive.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    "No ads or tracking",
                    "Zero data brokering",
                    "Open to everyone",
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

                <a
                  href={mailHref}
                  className="w-full h-12 rounded-sm bg-emerald-civic text-white dark:text-[#030B18] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-92 transition-opacity"
                >
                  <Heart className="h-4 w-4" />
                  Support Civic Vigilance
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <p className="text-center font-mono text-[11px] text-ink-muted flex items-center justify-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-civic shrink-0" />
                  Direct donation gateway coming soon · Request verified details via email
                </p>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.14}>
              <div className="rounded-sm border border-border bg-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink font-semibold">
                    How contributions are allocated
                  </span>
                  <span className="font-mono text-[10px] text-ink-muted uppercase tracking-[0.1em]">
                    Target Operational Split
                  </span>
                </div>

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
