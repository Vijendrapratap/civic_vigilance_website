"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Heart } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Amplify", href: "/#amplify" },
  { label: "News Validator", href: "/news-validator" },
  { label: "Journal", href: "/blog" },
  { label: "How It Works", href: "/#theory-of-change" },
  { label: "Support", href: "/#support" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/94 backdrop-blur-md border-b border-border shadow-[0_1px_0_rgba(7,28,51,0.05)]"
          : "bg-background/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, "/#home")}
          className="focus-visible:outline-none shrink-0"
          aria-label="Civic Vigilance Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive =
              (item.href === "/news-validator" && pathname === "/news-validator") ||
              (item.href === "/blog" && pathname.startsWith("/blog"));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-medium transition-colors duration-200 relative group py-1 ${
                  isActive ? "text-emerald-civic" : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 bottom-0 h-[1.5px] bg-emerald-civic transition-all duration-200 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            href="/#support"
            onClick={(e) => handleNavClick(e, "/#support")}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-sm bg-primary text-primary-foreground text-sm font-medium hover:opacity-92 transition-opacity duration-200"
          >
            <Heart className="h-3.5 w-3.5 text-saffron-civic" />
            Keep it running
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="lg:hidden h-9 w-9 rounded-sm border border-border flex items-center justify-center text-ink cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-background border-t border-b border-border px-4 py-5 space-y-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="block py-2 text-base font-medium text-ink border-b border-border/60 last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#support"
            onClick={(e) => handleNavClick(e, "/#support")}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 h-11 rounded-sm bg-primary text-primary-foreground text-sm font-medium"
          >
            <Heart className="h-4 w-4 text-saffron-civic" />
            Support Civic Vigilance
          </Link>
        </div>
      )}
    </header>
  );
}
