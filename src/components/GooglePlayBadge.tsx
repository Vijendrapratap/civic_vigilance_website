import React from "react";

interface GooglePlayBadgeProps {
  compact?: boolean;
  darkSurface?: boolean;
  className?: string;
}

export function GooglePlayBadge({
  compact = false,
  darkSurface = false,
  className = "",
}: GooglePlayBadgeProps) {
  return (
    <a
      href="mailto:contact@civicvigilance.com?subject=Notify%20Me%20on%20Google%20Play%20Launch&body=Hi%20Civic%20Vigilance%20team%2C%0A%0APlease%20notify%20me%20when%20the%20Android%20app%20goes%20live%20on%20Google%20Play."
      className={`group inline-flex items-center gap-3 rounded-sm border transition-all duration-200 ${
        compact ? "px-3.5 py-2" : "px-4.5 py-2.5"
      } ${
        darkSurface
          ? "bg-white/6 border-white/20 text-[#F4F6FA] hover:border-[#2AD38F] hover:bg-white/10"
          : "bg-[#071C33] border-[#071C33] text-[#FAF8F3] hover:bg-[#0B2A4A] dark:bg-surface-elevated dark:border-emerald-civic/45"
      } ${className}`}
      aria-label="Civic Vigilance app launching soon on Google Play — email for launch alert"
    >
      {/* Crisp multi-color Google Play triangle mark */}
      <svg
        viewBox="0 0 24 24"
        className={compact ? "h-5 w-5 shrink-0" : "h-6 w-6 shrink-0"}
        aria-hidden="true"
      >
        <path
          d="M3.6 2.3C3.3 2.6 3.1 3.1 3.1 3.7v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L3.7 2.2l-.1.1z"
          fill="#32BBFF"
        />
        <path
          d="M16.1 15.6l-3.1-3.1v-.2l3.1-3.1.1.1 3.7 2.1c1.1.6 1.1 1.6 0 2.2l-3.7 2-.1 0z"
          fill="#FFBC00"
        />
        <path
          d="M16.2 15.5L13 12.4 3.6 21.7c.4.4 1 .4 1.7 0l10.9-6.2z"
          fill="#F44336"
        />
        <path
          d="M16.2 9.3L5.3 3.1c-.7-.4-1.3-.4-1.7 0L13 12.4l3.2-3.1z"
          fill="#00E676"
        />
      </svg>

      <span className="flex flex-col leading-none text-left">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-80">
          Launching Soon on
        </span>
        <span
          className={`font-sans font-semibold tracking-[-0.01em] mt-1 ${
            compact ? "text-xs" : "text-sm"
          }`}
        >
          Google Play
        </span>
      </span>
    </a>
  );
}

export default GooglePlayBadge;
