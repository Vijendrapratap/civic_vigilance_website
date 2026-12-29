"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, FileCheck2 } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/lib/editorial";
import { EditorialReveal } from "./MotionPrimitives";

export default function JournalTeaserSection() {
  const latest = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <section
      id="journal"
      className="relative py-20 md:py-28 bg-surface border-b border-border overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <EditorialReveal className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic mb-3">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Connected to the News Engine · Editorial Blog</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.06]">
              From the Civic{" "}
              <span className="italic font-medium text-emerald-civic">Journal.</span>
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Deep-dive explainers generated alongside every validated trending story —
              plain language, source counts, and zero partisan commentary.
            </p>
          </EditorialReveal>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-sm border border-ink text-ink hover:bg-ink hover:text-background dark:border-emerald-civic dark:text-emerald-civic dark:hover:bg-emerald-civic dark:hover:text-[#030B18] text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
          >
            Read all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latest.map((article, idx) => (
            <EditorialReveal key={article.slug} delay={idx * 0.08}>
              <Link
                href={`/blog/${article.slug}`}
                className="group h-full flex flex-col rounded-sm border border-border bg-surface-elevated overflow-hidden hover:border-emerald-civic hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF9F5]">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[2px] bg-[#071C33]/90 text-[#FAF8F3] font-mono text-[10px]">
                    {article.code}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic font-semibold">
                      {article.category}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-ink mt-1.5 leading-snug group-hover:text-emerald-civic transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-ink-muted">
                    <span>{article.readTime}</span>
                    <span className="inline-flex items-center gap-1 text-emerald-civic">
                      <FileCheck2 className="h-3.5 w-3.5" /> {article.sourceCount} sources
                    </span>
                  </div>
                </div>
              </Link>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
