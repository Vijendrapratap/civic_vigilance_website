"use client";

import Image from "next/image";
import { Compass, ShieldCheck, Map, FileSignature, Mail } from "lucide-react";
import { EditorialReveal } from "./MotionPrimitives";

const FUTURE_PILLARS = [
  {
    phase: "Phase 02",
    icon: Compass,
    title: "Social & Civic Profiles",
    desc: "A quiet public record of street issues you raised, helped validate, and news briefs you saved — built for trust, not clout.",
  },
  {
    phase: "Phase 02",
    icon: ShieldCheck,
    title: "Verified Citizens & RWAs",
    desc: "Opt-in verification badges for resident welfare associations, local journalists, and community organisers.",
  },
  {
    phase: "Phase 03",
    icon: Map,
    title: "City Issue Heatmaps",
    desc: "Spot recurring pothole, drainage, and streetlight clusters across wards to back stronger civic planning.",
  },
  {
    phase: "Phase 03",
    icon: FileSignature,
    title: "Petition Mode",
    desc: "Gather verified neighbour signatures for stubborn, long-standing problems that need collective escalation.",
  },
];

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative py-24 md:py-28 bg-surface bg-topo-paper border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal>
          <div className="relative rounded-sm border-2 border-dashed border-emerald-civic/45 bg-surface-elevated p-6 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-dashed border-border">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-1 rounded-sm bg-saffron-civic/15 border border-saffron-civic/35 font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic font-semibold">
                  Planned · Future Phases
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  On the Horizon
                </span>
              </div>
              <span className="font-mono text-[11px] text-ink-muted">
                Community Roadmap
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-5">
                <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.08]">
                  A civic profile{" "}
                  <span className="italic font-medium text-emerald-civic">worth keeping.</span>
                </h2>
                <p className="text-base text-ink-muted leading-relaxed">
                  First we nail anonymous street amplification and the trending News
                  Validator. Later we&apos;ll expand into social civic profiles, verified
                  community roles, and city-wide insight tools.
                </p>

                <div className="rounded-sm border border-border bg-background/80 p-4 flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full border border-emerald-civic/40 bg-surface p-1.5 shrink-0 flex items-center justify-center">
                    <Image
                      src="/brand/civic-mark-mono.webp"
                      alt="Civic passport emblem"
                      width={48}
                      height={48}
                      className="h-10 w-10 object-contain dark:invert"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-civic">
                      Future Concept
                    </div>
                    <div className="font-serif text-lg font-bold text-ink truncate">
                      Citizen Pass · Ward Member
                    </div>
                    <div className="font-mono text-[11px] text-ink-muted">
                      Issues · Upvotes · Saved Briefs
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href="mailto:contact@civicvigilance.com?subject=Civic%20Vigilance%20Roadmap%20Updates"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-sm bg-ink text-background dark:bg-emerald-civic dark:text-[#030B18] text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <Mail className="h-4 w-4" />
                    Share ideas with the builders
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {FUTURE_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-5 rounded-sm border border-border bg-background/60"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Icon className="h-5 w-5 text-emerald-civic" />
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-saffron-civic">
                          {pillar.phase}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-ink">{pillar.title}</h3>
                      <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
