"use client";

import { Camera, WifiOff, Megaphone, Smartphone } from "lucide-react";
import { EditorialReveal, LiveBeacon, ParallaxFrame } from "./MotionPrimitives";
import { GooglePlayBadge } from "./GooglePlayBadge";

const APP_FEATURES = [
  {
    icon: Camera,
    title: "Camera + Auto GPS Stamp",
    desc: "Snap street proof with live coordinates baked straight onto the evidence frame.",
  },
  {
    icon: Megaphone,
    title: "One-Tap Authority Tagging",
    desc: "Auto-suggests active municipal & traffic handles based on where you stand.",
  },
  {
    icon: WifiOff,
    title: "Offline Queue & Sync",
    desc: "Capture issues even on weak signal — drafts upload automatically once you reconnect.",
  },
];

export default function AppLaunchSection() {
  return (
    <section
      id="mobile-app"
      className="relative py-20 md:py-28 bg-background border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-sm border border-border bg-surface p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Launch Pitch & Play Store Badge */}
          <EditorialReveal className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic">
              <LiveBeacon />
              <span>Android Release · Preparing Google Play Launch</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.06]">
              Carry Civic Vigilance{" "}
              <span className="italic font-medium text-emerald-civic">
                in your pocket.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-[54ch]">
              Our mobile app is built for the walk home — snap a hazard in seconds, tag
              the right officials publicly, and read neutral briefs on top trending news
              right from your phone.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {APP_FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <div
                    key={f.title}
                    className="p-4 rounded-sm border border-border bg-surface-elevated"
                  >
                    <Icon className="h-4.5 w-4.5 text-emerald-civic mb-2.5" />
                    <h3 className="font-serif text-base font-bold text-ink leading-snug">
                      {f.title}
                    </h3>
                    <p className="mt-1 text-xs text-ink-muted leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <GooglePlayBadge />
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                <Smartphone className="h-3.5 w-3.5 text-saffron-civic" />
                Android first · iOS planned next
              </span>
            </div>
          </EditorialReveal>

          {/* Right: Animated Parallax Phone Reveal Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <ParallaxFrame offset={18} className="relative">
              <div className="relative w-[240px] sm:w-[260px] rounded-[34px] border-[7px] border-[#071C33] bg-[#EEF4FB] shadow-[0_28px_60px_-28px_rgba(7,28,51,0.55)] overflow-hidden">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-18 h-4 rounded-full bg-[#071C33] z-10" />
                <video
                  src="/brand/civic-reveal.mp4"
                  poster="/brand/civic-reveal-poster.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Civic Vigilance Android app splash reveal"
                  className="w-full aspect-[9/16] object-cover block"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-4 -right-6 px-3 py-1.5 rounded-sm bg-[#030B18] text-[#F4F6FA] border border-white/15 font-mono text-[10px] uppercase tracking-[0.12em] shadow-md">
                <span className="text-[#2AD38F] mr-1.5">●</span>Play Store Soon
              </div>
            </ParallaxFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
