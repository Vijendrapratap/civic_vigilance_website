"use client";

import Link from "next/link";
import { Github, Mail, Heart, MapPin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { GooglePlayBadge } from "./GooglePlayBadge";

const platformLinks = [
  { name: "How It Works", href: "/#theory-of-change" },
  { name: "Social Tagging & Amplify", href: "/#amplify" },
  { name: "Android App (Play Store)", href: "/#mobile-app" },
  { name: "News Validator", href: "/news-validator" },
  { name: "Civic Journal (Blog)", href: "/blog" },
  { name: "Support & Donations", href: "/#support" },
];

const communityLinks = [
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms of Service", href: "/terms-of-service" },
  {
    name: "GitHub Repository",
    href: "https://github.com/Vijendrapratap/Civic-Vigilance",
    external: true,
  },
  { name: "Contact Team", href: "mailto:contact@civicvigilance.com", external: true },
];

export default function Footer() {
  return (
    <footer className="bg-[#030B18] text-[#F4F6FA] pt-16 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/#home" aria-label="Civic Vigilance Home">
              <BrandLogo forceDark />
            </Link>
            <p className="text-sm text-[#9DB0C6] leading-relaxed max-w-sm">
              We don&apos;t fix potholes — we make them impossible to ignore. Community-driven
              civic amplification and bias-free trending news briefs, kept free through
              independent citizen support.
            </p>
            <div className="space-y-1 text-xs font-mono text-[#9DB0C6]">
              <p className="inline-flex items-center gap-1.5 mr-4">
                <Mail className="h-3.5 w-3.5 text-[#2AD38F]" />
                <a
                  href="mailto:contact@civicvigilance.com"
                  className="hover:text-[#2AD38F] transition-colors"
                >
                  contact@civicvigilance.com
                </a>
              </p>
              <p className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#F5A623]" />
                Lucknow, UP, India
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <GooglePlayBadge compact darkSurface />
              <a
                href="https://github.com/Vijendrapratap/Civic-Vigilance"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Civic Vigilance on GitHub"
                className="h-9 w-9 rounded-sm border border-white/15 hover:border-[#2AD38F] text-[#F4F6FA] hover:text-[#2AD38F] flex items-center justify-center transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="mailto:contact@civicvigilance.com"
                aria-label="Email Civic Vigilance"
                className="h-9 w-9 rounded-sm border border-white/15 hover:border-[#2AD38F] text-[#F4F6FA] hover:text-[#2AD38F] flex items-center justify-center transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5A623] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#9DB0C6] hover:text-[#2AD38F] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5A623] mb-4">
              Community
            </h3>
            <ul className="space-y-2.5 text-sm">
              {communityLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-[#9DB0C6] hover:text-[#2AD38F] transition-colors"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-[#9DB0C6] hover:text-[#2AD38F] transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#9DB0C6]">
          <p>© {new Date().getFullYear()} Civic Vigilance · The People&apos;s Voice.</p>
          <p className="inline-flex items-center gap-1.5">
            Kept alive with <Heart className="h-3.5 w-3.5 text-[#F5A623]" /> community support
          </p>
        </div>
      </div>
    </footer>
  );
}
