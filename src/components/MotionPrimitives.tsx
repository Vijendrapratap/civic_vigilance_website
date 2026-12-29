"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function ScrollProgressRule() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-emerald-civic via-saffron-civic to-emerald-civic origin-left z-[60] pointer-events-none"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function EditorialReveal({
  children,
  delay = 0,
  className = "",
  y = 22,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxFrame({
  children,
  offset = 24,
  className = "",
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/** Smooth continuous editorial ticker for the News + Blog Engine */
export function EngineTicker({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/12 bg-[#061326] py-3 select-none">
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.16em] text-[#9DB0C6]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {loop.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2AD38F]" aria-hidden="true" />
              {item}
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** Scroll-drawn dashed emerald connector echoing the brand illustration & to-top.ch trail */
export function AnimatedTrailLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <div ref={ref} aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 44"
        className="w-full h-11"
        preserveAspectRatio="none"
      >
        <path
          d="M 10 22 Q 200 2, 400 22 T 800 22 T 1190 22"
          fill="none"
          stroke="var(--border)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <motion.path
          d="M 10 22 Q 200 2, 400 22 T 800 22 T 1190 22"
          fill="none"
          stroke="var(--emerald-civic)"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <circle cx="10" cy="22" r="4" fill="var(--emerald-civic)" />
        <circle cx="1190" cy="22" r="4" fill="var(--saffron-civic)" />
      </svg>
    </div>
  );
}

/** Subtle live radar pulse dot */
export function LiveBeacon({ color = "bg-emerald-civic" }: { color?: string }) {
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
      <span
        className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-70 ${color}`}
      />
      <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${color}`} />
    </span>
  );
}
