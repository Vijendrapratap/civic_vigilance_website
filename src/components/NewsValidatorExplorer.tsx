"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Scale,
  FileText,
  AlertTriangle,
  Sparkles,
  Heart,
  ArrowRight,
} from "lucide-react";
import { EditorialReveal } from "./MotionPrimitives";

interface SourceAudit {
  outlet: string;
  kind: "Primary Record" | "Wire Service" | "Local Beat" | "Official Note";
  sourceStatus: "Verified Primary" | "Verified Outlet" | "Official Source";
  framingScore: number; // -100 alarmed/critical, 0 neutral, +100 defensive/official
  excerpt: string;
  validationNote: string;
}

interface TrendingStory {
  id: string;
  rank: string;
  topic: string;
  heat: string;
  headline: string;
  blogSlug: string;
  verdict: "Misleading Framing" | "Needs Context" | "Partially Confirmed";
  plainBrief: string;
  keyFacts: string[];
  stillOpen: string[];
  marketOpinion: {
    alarmedAngle: string;
    defensiveAngle: string;
    loadedWords: string[];
    biasSummary: string;
  };
  sources: SourceAudit[];
}

const PIPELINE = [
  {
    num: "01",
    title: "Detect Top Trending News",
    icon: TrendingUp,
    detail:
      "You don't need to submit links. Our engine continuously watches what stories are surging across news wires, public portals, and social feeds so citizens get clarity on what everyone is arguing about right now.",
    outputs: ["Trending cluster", "Deduplicated topic", "Initial claim list"],
  },
  {
    num: "02",
    title: "Collect All Relevant Sources",
    icon: Layers,
    detail:
      "For each trending topic, the agent collects primary records (circulars, tenders, court orders), independent wire coverage, local on-ground reporters, and official press statements — not just the loudest viral post.",
    outputs: ["Primary PDFs", "Multi-outlet coverage", "Official replies"],
  },
  {
    num: "03",
    title: "Validate Each Source",
    icon: ShieldCheck,
    detail:
      "Before reading a single claim, the engine checks who published it, whether it cites a first-hand document or just recycles another tweet, and whether the publisher has a clear institutional or commercial stake.",
    outputs: ["Primary vs secondary tag", "Origin trail", "Conflict context"],
  },
  {
    num: "04",
    title: "Validate the News Claim",
    icon: CheckCircle2,
    detail:
      "Every specific date, statistic, policy rule, and quote is cross-checked against validated sources. Anything supported by records is marked confirmed; missing pieces stay honestly labeled unconfirmed.",
    outputs: ["Confirmed facts", "Unconfirmed gaps", "Contradictions"],
  },
  {
    num: "05",
    title: "Show Market Bias & Opinion",
    icon: Scale,
    detail:
      "Instead of hiding disagreement, we lay it out plainly: how alarmed critics frame it, how official voices defend it, and which emotional adjectives or sensational headlines are inflating the noise.",
    outputs: ["Opinion contrast", "Loaded-word highlights", "Framing spectrum"],
  },
  {
    num: "06",
    title: "Publish Plain, Short Brief",
    icon: FileText,
    detail:
      "Finally, the engine writes a short, calm, plain-language summary free of adjectives, sarcasm, and ideological slant — so you understand the real story in 30 seconds.",
    outputs: ["30-second read", "Neutral vocabulary", "Linked source trail"],
  },
];

const TRENDING_STORIES: TrendingStory[] = [
  {
    id: "water-tariff",
    rank: "#1 Trending",
    topic: "Civic Policy",
    heat: "48K+ discussions",
    headline: "Municipal Water Tariff Draft: What Actually Changes for Homes?",
    blogSlug: "municipal-water-tariff-draft-explained",
    verdict: "Misleading Framing",
    plainBrief:
      "A municipal draft proposes raising water rates by 2.8× only for commercial bulk users consuming over 50 KL/day. Standard households using under 20 KL/month stay unchanged. The draft is open for 30 days of public feedback and does not take effect Monday.",
    keyFacts: [
      "Domestic slab (0–20 KL/month) stays at the existing baseline rate.",
      "The 2.8× hike applies to commercial and industrial bulk meters (>50 KL/day).",
      "No council vote has occurred; objections are open for 30 days.",
    ],
    stillOpen: [
      "Whether apartment societies on shared bulk meters will be exempted cleanly.",
      "Final council voting date after consultation closes.",
    ],
    marketOpinion: {
      alarmedAngle:
        "Social posts claim ordinary families face a sudden 300% overnight hike starting Monday.",
      defensiveAngle:
        "Water board spokespeople dismiss all resident questions as baseless rumours without yet publishing a plain FAQ for shared-meter apartments.",
      loadedWords: ["jump 300%", "looted overnight", "next Monday", "gets buried"],
      biasSummary: "High sensationalism on social feeds; incomplete nuance from official press note.",
    },
    sources: [
      {
        outlet: "Municipal Draft Circular #WB-119",
        kind: "Primary Record",
        sourceStatus: "Verified Primary",
        framingScore: 0,
        excerpt: "Clause 4.2 retains existing baseline for domestic 0–20 KL monthly usage.",
        validationNote: "First-hand 12-page public PDF checked directly from portal notice.",
      },
      {
        outlet: "State Wire Desk",
        kind: "Wire Service",
        sourceStatus: "Verified Outlet",
        framingScore: 4,
        excerpt: "30-day public consultation opens prior to standing committee review.",
        validationNote: "Independent wire confirming timeline; no loaded adjectives used.",
      },
      {
        outlet: "Metro Civic Beat",
        kind: "Local Beat",
        sourceStatus: "Verified Outlet",
        framingScore: -22,
        excerpt: "Housing societies ask for written protection on shared bulk meters.",
        validationNote: "On-ground reporting quoting 4 RWA representatives directly.",
      },
      {
        outlet: "Water Board Clarification",
        kind: "Official Note",
        sourceStatus: "Official Source",
        framingScore: 34,
        excerpt: "Labels viral 300% household hike claim false; confirms domestic relief.",
        validationNote: "Official agency voice; naturally frames draft favourably.",
      },
    ],
  },
  {
    id: "ring-road",
    rank: "#2 Trending",
    topic: "Urban Ecology",
    heat: "92K+ reel views",
    headline: "Ring Road Widening: 312-Tree Tender vs Viral 4,000-Tree Claim",
    blogSlug: "ring-road-tree-felling-vs-viral-reel",
    verdict: "Needs Context",
    plainBrief:
      "Public tender records list 312 numbered roadside trees along a 4.2 km widening stretch — not 4,000. 118 are proposed for felling and 194 for transplantation. Mandatory forest-department objection hearings are still open before any felling begins.",
    keyFacts: [
      "Official inventory counts 312 trees across Km 14.0–18.2.",
      "Split: 118 felling, 194 transplantation proposed.",
      "15-day written citizen objection period is currently active.",
    ],
    stillOpen: [
      "Independent audit of survival rates from the contractor's earlier transplants.",
      "Exact location of compensatory sapling plantation plots.",
    ],
    marketOpinion: {
      alarmedAngle:
        "Short-form reels claim 4,000 heritage trees are being cut secretly overnight right now.",
      defensiveAngle:
        "Contractor statements imply transplantation equals zero loss, skipping prior survival-rate concerns.",
      loadedWords: ["secretly cutting", "4,000 trees", "TONIGHT", "total destruction"],
      biasSummary: "Night footage of utility-cable work was misattributed to tree felling.",
    },
    sources: [
      {
        outlet: "Forest Dept. Public Notice #FD-88",
        kind: "Primary Record",
        sourceStatus: "Verified Primary",
        framingScore: 0,
        excerpt: "Lists 312 GPS-numbered trees and invites written citizen objections.",
        validationNote: "Verified primary inventory table.",
      },
      {
        outlet: "City Express Desk",
        kind: "Wire Service",
        sourceStatus: "Verified Outlet",
        framingScore: 6,
        excerpt: "Traffic police logs confirm night work was utility-cable shifting.",
        validationNote: "Cross-checked with public night-diversion bulletin.",
      },
      {
        outlet: "Green Ward Collective",
        kind: "Local Beat",
        sourceStatus: "Verified Outlet",
        framingScore: -40,
        excerpt: "Highlights 2024 data showing 41% survival in earlier summer relocations.",
        validationNote: "Local advocacy group citing verifiable past audit figures.",
      },
    ],
  },
  {
    id: "school-audit",
    rank: "#3 Trending",
    topic: "Education",
    heat: "31K+ shares",
    headline: "District School Meal Audit: What the Sample Actually Found",
    blogSlug: "school-meal-audit-beyond-partisan-threads",
    verdict: "Partially Confirmed",
    plainBrief:
      "Inspectors audited 42 of 310 district schools. 27 passed every hygiene and nutrition check, 9 received hygiene or record-keeping memos, and 6 faced grain delivery delays. Re-inspections are scheduled within 21 days.",
    keyFacts: [
      "Audit covered 42 schools (13.5% of the district's 310 schools).",
      "27 schools met full standards; 9 had kitchen/record notices; 6 had supply delays.",
      "Formal 21-day re-inspection orders are in effect.",
    ],
    stillOpen: [
      "Condition of the 268 schools not included in this surprise round.",
      "Whether vendor penalties have been executed.",
    ],
    marketOpinion: {
      alarmedAngle:
        "Opposition threads extrapolate the 9 flagged kitchens into claims that every school collapsed.",
      defensiveAngle:
        "Official briefings spotlight the 64% pass rate while downplaying recurring supply delays.",
      loadedWords: ["EVERY school failed", "complete collapse", "resign immediately"],
      biasSummary: "Both sides selectively highlight one slice of a 42-school joint inspection memo.",
    },
    sources: [
      {
        outlet: "Joint District Inspection Summary",
        kind: "Primary Record",
        sourceStatus: "Verified Primary",
        framingScore: 0,
        excerpt: "42 audited: 27 compliant, 9 hygiene notices, 6 supply delays.",
        validationNote: "Signed by Food Safety Officer and Block Education Officer.",
      },
      {
        outlet: "District Daily",
        kind: "Local Beat",
        sourceStatus: "Verified Outlet",
        framingScore: -20,
        excerpt: "Parents in 3 flagged wards call for public kitchen-log uploads.",
        validationNote: "Direct parent committee interviews.",
      },
      {
        outlet: "Education Directorate Brief",
        kind: "Official Note",
        sourceStatus: "Official Source",
        framingScore: 36,
        excerpt: "Emphasizes calorie benchmark met in 39 of 42 sampled schools.",
        validationNote: "Official agency response emphasizing compliance metrics.",
      },
    ],
  },
];

const VERDICT_BADGE: Record<TrendingStory["verdict"], string> = {
  "Misleading Framing": "bg-spin-red/12 text-spin-red border-spin-red/30",
  "Needs Context": "bg-saffron-civic/14 text-saffron-civic border-saffron-civic/35",
  "Partially Confirmed": "bg-emerald-civic/12 text-emerald-civic border-emerald-civic/30",
};

export default function NewsValidatorExplorer() {
  const [activeStep, setActiveStep] = useState(0);
  const [storyId, setStoryId] = useState(TRENDING_STORIES[0].id);
  const [tab, setTab] = useState<"brief" | "bias" | "sources">("brief");

  const step = PIPELINE[activeStep];
  const story = TRENDING_STORIES.find((s) => s.id === storyId) ?? TRENDING_STORIES[0];

  return (
    <div className="bg-background text-foreground">
      {/* Standalone Hero */}
      <section className="pt-28 pb-16 md:pt-32 md:pb-24 bg-[#030B18] text-[#F4F6FA] border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
              Dedicated Feature · In Active Build · Illustrative Preview
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-[-0.02em] leading-[1.04]">
              One calm brief behind{" "}
              <span className="italic font-medium text-[#2AD38F]">
                every trending story.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#B5C4D8] leading-relaxed max-w-[56ch]">
              Modern social feeds bury facts beneath opinion, rage, and half-context clips.
              The Civic Vigilance News Validator does <strong className="text-white">not</strong>{" "}
              wait for you to paste links — it automatically tracks top trending news,
              validates every source and claim, maps market bias, and writes a plain,
              short version anyone can trust.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#sample-edition"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-sm bg-[#2AD38F] text-[#030B18] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Read sample edition
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/#support"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-sm border border-white/20 text-white text-sm font-medium hover:border-[#2AD38F] hover:text-[#2AD38F] transition-colors"
              >
                <Heart className="h-4 w-4 text-[#F5A623]" />
                Support this engine
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-white/15 bg-[#081629] p-3">
              <div className="flex items-center justify-between px-1 pb-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#9DB0C6]">
                <span>Automated News Desk</span>
                <span className="text-[#2AD38F]">Zero Ads · Zero Slant</span>
              </div>
              <div className="relative aspect-square w-full overflow-hidden rounded-[2px]">
                <Image
                  src="/story/panel_news_lens.webp"
                  alt="Magnifying glass focusing newspaper columns into a clear civic image"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 6-Step Automatic Pipeline Explanation */}
      <section className="py-20 md:py-24 bg-surface border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EditorialReveal className="max-w-2xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic mb-2.5">
              How It Works Behind the Scenes
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ink leading-[1.08]">
              Six deliberate steps from{" "}
              <span className="italic font-medium">noise to clarity.</span>
            </h2>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Step buttons */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {PIPELINE.map((p, idx) => {
                const Icon = p.icon;
                const active = idx === activeStep;
                return (
                  <button
                    key={p.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full p-4 rounded-sm border text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                      active
                        ? "bg-ink text-background border-ink dark:bg-emerald-civic dark:text-[#030B18] dark:border-emerald-civic"
                        : "bg-surface-elevated text-ink border-border hover:border-emerald-civic"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold ${
                        active ? "text-saffron-civic dark:text-[#030B18]" : "text-emerald-civic"
                      }`}
                    >
                      {p.num}
                    </span>
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="font-serif text-base font-bold">{p.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active step detail */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-sm bg-surface-elevated border border-border p-7 sm:p-10 shadow-[0_18px_45px_-28px_rgba(7,28,51,0.28)]"
                >
                  <div className="flex items-center justify-between gap-2 pb-4 mb-6 border-b border-dashed border-border">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-civic font-semibold">
                      Stage {step.num} of 06
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      Automated AI Agent
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
                    {step.detail}
                  </p>

                  <div className="mt-8 pt-5 border-t border-border">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-3">
                      Output handed to next stage
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {step.outputs.map((out) => (
                        <span
                          key={out}
                          className="px-3 py-1.5 rounded-sm bg-emerald-civic/12 text-emerald-civic font-mono text-xs font-medium"
                        >
                          ✓ {out}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Live Trending Board (Illustrative Sample Edition) */}
      <section id="sample-edition" className="py-20 md:py-28 bg-background border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-saffron-civic mb-2">
                Illustrative Sample Edition · No Link Submission
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-ink">
                Today&apos;s top trending brief desk
              </h2>
            </div>
            <p className="text-sm text-ink-muted max-w-sm">
              Pick any trending topic below to inspect the plain brief, the market bias
              &amp; opinion split, and the validated source trail.
            </p>
          </div>

          {/* Story selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-8">
            {TRENDING_STORIES.map((s) => {
              const active = s.id === story.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStoryId(s.id);
                    setTab("brief");
                  }}
                  className={`p-4 rounded-sm border text-left transition-all cursor-pointer ${
                    active
                      ? "bg-ink text-background border-ink dark:bg-emerald-civic dark:text-[#030B18] dark:border-emerald-civic"
                      : "bg-surface-elevated border-border hover:border-emerald-civic"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] mb-2">
                    <span className={active ? "text-saffron-civic dark:text-[#030B18]" : "text-emerald-civic"}>
                      {s.rank} · {s.topic}
                    </span>
                    <span className="opacity-70">{s.heat}</span>
                  </div>
                  <div className="font-serif text-lg font-bold leading-snug">
                    {s.headline}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dossier viewer */}
          <div className="rounded-sm bg-surface-elevated border border-border overflow-hidden shadow-[0_18px_50px_-30px_rgba(7,28,51,0.3)]">
            <div className="px-5 sm:px-8 py-4 border-b border-border bg-surface/60 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-ink-muted">{story.rank}</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border font-mono text-[11px] font-medium ${VERDICT_BADGE[story.verdict]}`}
                >
                  {story.verdict}
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  {story.sources.length} sources validated (sample)
                </span>
              </div>

              <div className="inline-flex rounded-sm border border-border bg-background p-0.5">
                {(
                  [
                    { id: "brief", label: "Plain Brief" },
                    { id: "bias", label: "Market Bias & Opinion" },
                    { id: "sources", label: "Source Audit" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.06em] rounded-[2px] transition-colors cursor-pointer ${
                      tab === t.id
                        ? "bg-emerald-civic text-white dark:text-[#030B18]"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-6">
                {story.headline}
              </h3>

              {tab === "brief" && (
                <div className="space-y-6">
                  <div className="p-6 rounded-sm bg-emerald-civic/[0.06] border border-emerald-civic/25">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-civic font-semibold mb-2">
                      Plain &amp; Simple Summary · Zero Bias · 30-Second Read
                    </div>
                    <p className="font-serif text-xl sm:text-2xl leading-relaxed text-ink">
                      {story.plainBrief}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 rounded-sm border border-border bg-background/50">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-civic font-semibold mb-3 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Verified Facts
                      </div>
                      <ul className="space-y-2 text-sm text-ink">
                        {story.keyFacts.map((f) => (
                          <li key={f} className="flex gap-2">
                            <span className="text-emerald-civic font-mono">✓</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-5 rounded-sm border border-border bg-background/50">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic font-semibold mb-3 flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" /> Still Open / Unconfirmed
                      </div>
                      <ul className="space-y-2 text-sm text-ink">
                        {story.stillOpen.map((u) => (
                          <li key={u} className="flex gap-2">
                            <span className="text-saffron-civic font-mono">?</span>
                            <span>{u}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/blog/${story.blogSlug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-civic hover:underline underline-offset-4"
                    >
                      Read the full Journal explainer
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              )}

              {tab === "bias" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 rounded-sm bg-spin-red/[0.06] border border-spin-red/30">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-spin-red font-semibold mb-2 flex items-center gap-1.5">
                        <AlertTriangle className="h-3.5 w-3.5" /> Alarmed / Critical Spin
                      </div>
                      <p className="text-sm sm:text-base text-ink leading-relaxed">
                        {story.marketOpinion.alarmedAngle}
                      </p>
                    </div>
                    <div className="p-5 rounded-sm bg-saffron-civic/[0.08] border border-saffron-civic/35">
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic font-semibold mb-2 flex items-center gap-1.5">
                        <Scale className="h-3.5 w-3.5" /> Official / Defensive Angle
                      </div>
                      <p className="text-sm sm:text-base text-ink leading-relaxed">
                        {story.marketOpinion.defensiveAngle}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 rounded-sm border border-border bg-background/50">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2.5">
                      Loaded language stripped from the brief
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {story.marketOpinion.loadedWords.map((w) => (
                        <span
                          key={w}
                          className="px-2.5 py-1 rounded-sm bg-spin-red/12 text-spin-red font-mono text-xs"
                        >
                          &ldquo;{w}&rdquo;
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-ink-muted">
                      <strong className="text-ink">Bias takeaway: </strong>
                      {story.marketOpinion.biasSummary}
                    </p>
                  </div>
                </div>
              )}

              {tab === "sources" && (
                <div className="space-y-3">
                  {story.sources.map((src) => {
                    const pct = Math.min(94, Math.max(6, (src.framingScore + 100) / 2));
                    return (
                      <div
                        key={src.outlet}
                        className="p-4 sm:p-5 rounded-sm border border-border bg-background/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-serif text-lg font-bold text-ink">
                              {src.outlet}
                            </span>
                            <span className="px-2 py-0.5 rounded-[2px] bg-secondary font-mono text-[10px] text-ink-muted">
                              {src.kind}
                            </span>
                            <span className="px-2 py-0.5 rounded-[2px] bg-emerald-civic/12 font-mono text-[10px] text-emerald-civic">
                              {src.sourceStatus}
                            </span>
                          </div>
                          <p className="text-sm text-ink">&ldquo;{src.excerpt}&rdquo;</p>
                          <p className="text-xs text-ink-muted">{src.validationNote}</p>
                        </div>

                        <div className="shrink-0 w-44">
                          <div className="flex justify-between font-mono text-[9px] uppercase text-ink-muted mb-1">
                            <span>Critical</span>
                            <span>Neutral</span>
                            <span>Official</span>
                          </div>
                          <div className="relative h-2 rounded-full bg-border">
                            <span className="absolute top-0 bottom-0 left-1/2 w-px bg-ink/40" />
                            <span
                              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-3 w-3 rounded-full ${
                                Math.abs(src.framingScore) <= 10
                                  ? "bg-emerald-civic"
                                  : src.framingScore < 0
                                  ? "bg-spin-red"
                                  : "bg-saffron-civic"
                              }`}
                              style={{ left: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Funding CTA tied directly to News Validator compute */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic">
            Keep Neutral News Free
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
            Unbiased verification costs real compute — not clickbait.
          </h2>
          <p className="text-ink-muted max-w-xl mx-auto">
            Your community contribution keeps our source-validation agents running 24/7
            without ads, paywalls, or partisan backing.
          </p>
          <div className="pt-2">
            <Link
              href="/#support"
              className="inline-flex items-center gap-2 h-12 px-6 rounded-sm bg-ink text-background dark:bg-emerald-civic dark:text-[#030B18] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Heart className="h-4 w-4 text-saffron-civic dark:text-[#030B18]" />
              Back Civic Vigilance
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
