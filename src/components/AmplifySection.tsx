"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Copy,
  Check,
  Shield,
  User,
  Lock,
  ArrowBigUp,
  Share2,
  Construction,
  Lightbulb,
  Trash2,
  Droplets,
  TrafficCone,
  Megaphone,
  WifiOff,
} from "lucide-react";
import { EditorialReveal } from "./MotionPrimitives";

const CATEGORIES = [
  { id: "pothole", label: "Pothole", tag: "#Pothole #RoadSafety", icon: Construction },
  { id: "garbage", label: "Garbage", tag: "#CleanCity #WasteAlert", icon: Trash2 },
  { id: "light", label: "Streetlight", tag: "#StreetLights #SafeStreets", icon: Lightbulb },
  { id: "water", label: "Water Leak", tag: "#WaterLeak #CivicAction", icon: Droplets },
  { id: "traffic", label: "Traffic Hazard", tag: "#TrafficAlert #RoadSafety", icon: TrafficCone },
] as const;

const AUTHORITY_HANDLES = [
  { handle: "@municipal_corp", role: "Municipal Corp" },
  { handle: "@trafficpolice", role: "Traffic Police" },
  { handle: "@ward_office", role: "Local Ward" },
  { handle: "@waterboard_city", role: "Water Board" },
  { handle: "@power_discom", role: "Power Utility" },
];

const PRIVACY_TIERS = [
  {
    id: "anonymous",
    label: "Anonymous",
    icon: Shield,
    desc: "Posted via @CivicVigilance so your personal name stays private.",
    authorLine: "@CivicVigilance (Anonymous Citizen)",
  },
  {
    id: "personal",
    label: "Personal X",
    icon: User,
    desc: "Shared under your own handle so officials can reply directly.",
    authorLine: "@YourHandle",
  },
  {
    id: "app",
    label: "App-Only",
    icon: Lock,
    desc: "Starts inside the local community feed for neighbours to verify first.",
    authorLine: "Community Feed · Pending Public Boost",
  },
] as const;

const IMPACT_GALLERY = [
  {
    img: "/story/panel_hazard.webp",
    eyebrow: "Real Daily Risk",
    title: "Built for commuters & families",
    desc: "Cyclists, schoolchildren, and two-wheeler riders pay the highest price when street hazards sit unreported.",
  },
  {
    img: "/story/panel_reporter.webp",
    eyebrow: "Media Amplification",
    title: "Turns local issues into stories",
    desc: "Journalists and NGOs can spot high-upvote, geo-tagged problems with verified photo evidence immediately.",
  },
  {
    img: "/story/panel_community.webp",
    eyebrow: "RWA & Collective Power",
    title: "Coordinate across your whole ward",
    desc: "Resident groups can rally neighbours around recurring drains, dark lanes, and unsafe crossings.",
  },
];

export default function AmplifySection() {
  const [catId, setCatId] = useState<string>(CATEGORIES[0].id);
  const [privacyId, setPrivacyId] = useState<(typeof PRIVACY_TIERS)[number]["id"]>("anonymous");
  const [selectedHandles, setSelectedHandles] = useState<string[]>([
    "@municipal_corp",
    "@trafficpolice",
  ]);
  const [location, setLocation] = useState("Station Road, Near Metro Gate 2");
  const [note, setNote] = useState(
    "Large waterlogged pothole slowing traffic and risking two-wheelers after sunset."
  );
  const [copied, setCopied] = useState(false);
  const [demoVotes, setDemoVotes] = useState(142);
  const [upvoted, setUpvoted] = useState(false);

  const category = CATEGORIES.find((c) => c.id === catId) ?? CATEGORIES[0];
  const privacy = PRIVACY_TIERS.find((p) => p.id === privacyId) ?? PRIVACY_TIERS[0];

  const toggleHandle = (handle: string) => {
    setSelectedHandles((prev) =>
      prev.includes(handle) ? prev.filter((h) => h !== handle) : [...prev, handle]
    );
  };

  const composedPost = [
    `Civic issue reported via Civic Vigilance ${category.tag}`,
    note.trim() || `${category.label} issue needing urgent public attention.`,
    `Location: ${location.trim() || "GPS pinned via Civic Vigilance"}`,
    `Maps: https://maps.google.com/?q=19.1511,73.0767`,
    selectedHandles.length ? `Attn: ${selectedHandles.join(" ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedPost);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="amplify"
      className="relative py-24 md:py-32 bg-background border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <EditorialReveal className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic mb-3">
              <Megaphone className="h-3.5 w-3.5" />
              <span>Pillar 01 · Social Tagging &amp; Reporting Studio</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.06]">
              Tag governing entities{" "}
              <span className="italic font-medium text-emerald-civic">
                where they actually listen.
              </span>
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.08} className="lg:col-span-5">
            <p className="text-base text-ink-muted leading-relaxed">
              Municipal corporations, traffic police, and civic boards respond far faster on
              public social feeds than inside buried complaint portals. Build a clean,
              evidence-backed post in seconds — anonymously if you prefer.
            </p>
          </EditorialReveal>
        </div>

        {/* Interactive Social-Tagging Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Builder Controls */}
          <EditorialReveal className="lg:col-span-7">
            <div className="rounded-sm bg-surface-elevated border border-border p-5 sm:p-7 space-y-6 shadow-[0_18px_50px_-30px_rgba(7,28,51,0.3)]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-dashed border-border">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink font-semibold">
                  Social Issue Composer (Interactive Demo)
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-civic">
                  <WifiOff className="h-3 w-3" /> Offline Queue Ready in App
                </span>
              </div>

              {/* 1. Issue type */}
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2.5">
                  1. Issue category
                </span>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => {
                    const Icon = c.icon;
                    const active = c.id === catId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCatId(c.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? "bg-ink text-background border-ink dark:bg-emerald-civic dark:text-[#030B18] dark:border-emerald-civic"
                            : "bg-background text-ink border-border hover:border-emerald-civic"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Governing entities to tag */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    2. Tag governing entities (example handles)
                  </span>
                  <span className="font-mono text-[10px] text-saffron-civic">
                    {selectedHandles.length} tagged
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {AUTHORITY_HANDLES.map((item) => {
                    const active = selectedHandles.includes(item.handle);
                    return (
                      <button
                        key={item.handle}
                        type="button"
                        onClick={() => toggleHandle(item.handle)}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                          active
                            ? "bg-emerald-civic/14 border-emerald-civic text-emerald-civic font-medium"
                            : "bg-background border-border text-ink-muted hover:border-ink/40 hover:text-ink"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {item.handle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Location + description */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="amp-location"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1.5"
                  >
                    3. Auto-geotagged landmark
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-emerald-civic" />
                    <input
                      id="amp-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full h-10 pl-9 pr-3 text-sm rounded-sm bg-background border border-input text-ink focus:outline-none focus:border-emerald-civic"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="amp-note"
                    className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-1.5"
                  >
                    4. Short evidence note
                  </label>
                  <input
                    id="amp-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full h-10 px-3 text-sm rounded-sm bg-background border border-input text-ink focus:outline-none focus:border-emerald-civic"
                  />
                </div>
              </div>

              {/* 4. Privacy tier */}
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-2.5">
                  5. Privacy tier
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PRIVACY_TIERS.map((tier) => {
                    const Icon = tier.icon;
                    const active = tier.id === privacyId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setPrivacyId(tier.id)}
                        className={`p-3 rounded-sm border text-left transition-colors cursor-pointer ${
                          active
                            ? "border-emerald-civic bg-emerald-civic/[0.07]"
                            : "border-border bg-background/50 hover:border-ink/30"
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                          <Icon className="h-3.5 w-3.5 text-emerald-civic" />
                          {tier.label}
                        </div>
                        <p className="mt-1 text-[11px] text-ink-muted leading-snug">
                          {tier.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Right: Live Post Preview Card + Mobile App Reveal */}
          <div className="lg:col-span-5 space-y-5">
            <EditorialReveal delay={0.1}>
              <div className="rounded-sm bg-[#030B18] text-[#F4F6FA] border border-white/12 p-5 sm:p-6 shadow-[0_22px_50px_-28px_rgba(3,11,24,0.75)]">
                <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-white/12">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Image
                      src="/brand/civic-icon-dark.png"
                      alt="Civic Vigilance badge"
                      width={28}
                      height={28}
                      className="h-7 w-auto object-contain shrink-0"
                    />
                    <div className="min-w-0 leading-tight">
                      <div className="text-xs font-semibold text-white truncate">
                        {privacy.authorLine}
                      </div>
                      <div className="font-mono text-[10px] text-[#2AD38F]">
                        GPS Verified · Draft Social Post
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#F5A623] shrink-0">
                    X / Share
                  </span>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#E6ECF4]">
                  {composedPost}
                </pre>

                {/* Engagement bar mirroring Reddit-style validation */}
                <div className="mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setUpvoted((prev) => !prev);
                        setDemoVotes((v) => (upvoted ? v - 1 : v + 1));
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm text-xs font-mono border transition-colors cursor-pointer ${
                        upvoted
                          ? "bg-[#2AD38F] text-[#030B18] border-[#2AD38F] font-semibold"
                          : "border-white/20 text-[#E6ECF4] hover:border-[#2AD38F]"
                      }`}
                    >
                      <ArrowBigUp className="h-4 w-4" />
                      {demoVotes} upvotes
                    </button>
                    <span className="font-mono text-[10px] text-[#9DB0C6]">
                      sample reach
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#2AD38F] text-[#030B18] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy draft post
                      </>
                    )}
                  </button>
                </div>
              </div>
            </EditorialReveal>

            {/* Compact mobile reveal video card */}
            <EditorialReveal delay={0.16}>
              <div className="rounded-sm border border-border bg-surface p-4 flex items-center gap-4">
                <div className="relative w-[78px] shrink-0 rounded-[12px] border-[3px] border-ink bg-[#EEF4FB] overflow-hidden shadow-sm">
                  <video
                    src="/brand/civic-reveal.mp4"
                    poster="/brand/civic-reveal-poster.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label="Civic Vigilance mobile reveal animation"
                    className="w-full aspect-[9/16] object-cover block"
                  />
                </div>
                <div className="space-y-1.5 text-xs sm:text-sm">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-civic">
                    <Share2 className="h-3 w-3" /> Mobile Share Sheet
                  </div>
                  <p className="font-serif text-lg font-bold text-ink leading-snug">
                    One tap to share image + pre-tagged caption
                  </p>
                  <p className="text-ink-muted leading-snug">
                    Auto-copies formatted text so even strict social apps let you paste
                    authority tags effortlessly.
                  </p>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* Visual Impact Gallery */}
        <div className="mt-16 pt-12 border-t border-dashed border-border grid grid-cols-1 md:grid-cols-3 gap-6">
          {IMPACT_GALLERY.map((item, idx) => (
            <EditorialReveal key={item.title} delay={idx * 0.08}>
              <figure className="h-full flex flex-col rounded-sm border border-border bg-surface overflow-hidden">
                <div className="relative aspect-[16/11] overflow-hidden bg-[#FAF9F5]">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-5 flex-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic font-semibold">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-ink mt-1">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                    {item.desc}
                  </p>
                </figcaption>
              </figure>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
