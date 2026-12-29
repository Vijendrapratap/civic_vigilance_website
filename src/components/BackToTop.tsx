"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-5 z-40 h-10 w-10 rounded-sm bg-ink text-background dark:bg-emerald-civic dark:text-[#030B18] border border-border shadow-md flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
