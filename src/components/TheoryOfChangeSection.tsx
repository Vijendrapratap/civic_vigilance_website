"use client";

import Image from "next/image";
import { ArrowRight, Check, X } from "lucide-react";
import { EditorialReveal, AnimatedTrailLine } from "./MotionPrimitives";

const ACTS = [
  {
    num: "01",
    label: "Spot & Document",
    title: "Capture proof in under 60 seconds",
    desc: "Snap a pothole, overflowing bin, broken streetlight, or water leak with an automatic GPS overlay. Works offline too — queued reports sync once your signal returns.",
    img: "/story/panel_snap.webp",
    alt: "Citizen photographing a deep street pothole on her smartphone",
    accent: "text-emerald-civic",
  },
  {
    num: "02",
    label: "Tag Where It Counts",
    title: "Put governing entities on public notice",
    desc: "Officials rarely reply to hidden portal numbers — they are far more active on social media. We suggest the exact municipal handles for your location and issue so you can tag them publicly.",
    img: "/story/panel_megaphone.webp",
    alt: "Hand holding smartphone with megaphone pointing toward City Hall",
    accent: "text-saffron-civic",
  },
  {
    num: "03",
    label: "Collective Validation",
    title: "One voice is easy to miss. A lane isn't.",
    desc: "Neighbours upvote real problems, add context in threaded comments, and share deep links across WhatsApp and X — building visible community consensus.",
    img: "/story/panel_neighbors.webp",
    alt: "Diverse neighbors smiling and reviewing a civic report together on a phone",
    accent: "text-emerald-civic",
  },
  {
    num: "04",
    label: "Visible Accountability",
    title: "High visibility drives real-world action",
    desc: "As public engagement grows, local reporters and civic bodies take notice. We don't pretend to replace government — we make community problems impossible to ignore.",
    img: "/story/panel_fixed.webp",
    alt: "Municipal road workers repairing a pothole with cones and compactor",
    accent: "text-saffron-civic",
  },
];

const ARE_LIST = [
  "Community reporting & upvoting feed",
  "Public social-media amplifier (X & share sheets)",
  "Geo-tagged photo evidence repository",
  "AI-validated neutral briefs on trending news",
  "Anonymous-first empowerment tool",
];

const NOT_LIST = [
  "Not a government-run complaint portal",
  "Not a closed ticket queue that hides issues",
  "Not responsible for municipal repair timelines",
  "Not funded by political parties or advertisers",
  "Not another outrage-driven social feed",
];

export default function TheoryOfChangeSection() {
  return (
    <section
      id="theory-of-change"
      className="relative py-24 md:py-32 bg-surface border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EditorialReveal className="max-w-3xl mb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic mb-3">
            The Theory of Change
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.02em] text-ink leading-[1.06]">
            Why quiet complaints fail — and how{" "}
            <span className="italic font-medium text-emerald-civic">
              public proof wins.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
            Every step of Civic Vigilance is designed around one honest insight:
            visibility creates urgency.
          </p>
        </EditorialReveal>

        {/* Scroll-drawn dashed civic connector echoing the brand trail */}
        <AnimatedTrailLine className="mb-8 hidden md:block" />

        {/* 4 Illustrated Story Acts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
          {ACTS.map((act, idx) => (
            <EditorialReveal key={act.num} delay={idx * 0.08}>
              <article className="group h-full flex flex-col rounded-sm border border-border bg-surface-elevated overflow-hidden hover:border-emerald-civic/60 hover:-translate-y-1 transition-all duration-300">
                <div className="relative aspect-square overflow-hidden bg-[#FAF9F5]">
                  <Image
                    src={act.img}
                    alt={act.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[2px] bg-[#071C33]/90 text-[#FAF8F3] font-mono text-[10px] uppercase tracking-[0.14em]">
                    Act {act.num}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.14em] font-semibold ${act.accent}`}
                    >
                      {act.label}
                    </span>
                    {idx < ACTS.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block h-3.5 w-3.5 text-ink-muted/60"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink leading-snug">
                    {act.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>

        {/* Honest Clarity Strip: What We Are vs What We Are Not */}
        <EditorialReveal delay={0.1} className="mt-14">
          <div className="rounded-sm border border-border bg-surface-elevated overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="p-6 sm:p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-civic font-semibold mb-4">
                What Civic Vigilance Is
              </div>
              <ul className="space-y-3 text-sm text-ink">
                {ARE_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 h-5 w-5 rounded-full bg-emerald-civic/14 text-emerald-civic flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 bg-background/40">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted font-semibold mb-4">
                What We Are Not (Honest Scope)
              </div>
              <ul className="space-y-3 text-sm text-ink-muted">
                {NOT_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 h-5 w-5 rounded-full bg-secondary text-ink-muted flex items-center justify-center shrink-0">
                      <X className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
