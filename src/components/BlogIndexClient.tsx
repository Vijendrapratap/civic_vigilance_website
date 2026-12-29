"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, FileCheck2, Radio } from "lucide-react";
import {
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  type JournalCategory,
} from "@/lib/editorial";

const VERDICT_STYLE: Record<string, string> = {
  "Misleading Framing": "bg-spin-red/12 text-spin-red border-spin-red/30",
  "Needs Context": "bg-saffron-civic/14 text-saffron-civic border-saffron-civic/35",
  "Partially Confirmed": "bg-emerald-civic/12 text-emerald-civic border-emerald-civic/30",
  "Field Guide": "bg-ink/8 text-ink border-ink/20 dark:bg-white/10 dark:text-white dark:border-white/20",
};

export default function BlogIndexClient() {
  const [category, setCategory] = useState<"All" | JournalCategory>("All");

  const filtered =
    category === "All"
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === category);

  const [featured, ...rest] = filtered;

  return (
    <div className="bg-background text-foreground">
      {/* Header */}
      <section className="pt-28 pb-14 md:pt-32 md:pb-16 bg-topo-paper border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-8 border-b border-border font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            <span className="inline-flex items-center gap-2 text-emerald-civic">
              <Radio className="h-3.5 w-3.5" />
              Connected to the News Validator Engine
            </span>
            <span>Long-form Explainers · Field Notes · Source Audits</span>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-[-0.02em] text-ink leading-[1.04]">
              The Civic{" "}
              <span className="italic font-medium text-emerald-civic">Journal.</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
              Every time the News Validator breaks down a trending story, this journal
              publishes the deeper plain-language explainer — context, primary records,
              and what was stripped out of the viral noise.
            </p>
          </div>

          {/* Animated layoutId Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Journal categories">
            {JOURNAL_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`relative px-4 py-2 text-xs font-mono uppercase tracking-[0.1em] rounded-sm transition-colors cursor-pointer ${
                    active ? "text-background dark:text-[#030B18]" : "text-ink-muted hover:text-ink border border-border bg-surface-elevated"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="journalCategoryPill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-ink dark:bg-emerald-civic"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-12"
            >
              {/* Featured lead article */}
              {featured && (
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 rounded-sm border border-border bg-surface-elevated overflow-hidden hover:border-emerald-civic transition-colors"
                >
                  <div className="lg:col-span-5 relative aspect-[16/11] lg:aspect-auto min-h-[260px] overflow-hidden bg-[#FAF9F5]">
                    <Image
                      src={featured.image}
                      alt={featured.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic font-semibold">
                          Featured · {featured.category}
                        </span>
                        {featured.verdict && (
                          <span
                            className={`px-2 py-0.5 rounded-full border font-mono text-[10px] ${VERDICT_STYLE[featured.verdict]}`}
                          >
                            {featured.verdict}
                          </span>
                        )}
                      </div>
                      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ink leading-tight group-hover:text-emerald-civic transition-colors">
                        {featured.title}
                      </h2>
                      <p className="mt-3 text-base text-ink-muted leading-relaxed">
                        {featured.excerpt}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-dashed border-border text-xs font-mono text-ink-muted">
                      <div className="flex flex-wrap items-center gap-4">
                        <span>{featured.date}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {featured.readTime}
                        </span>
                        <span className="inline-flex items-center gap-1 text-emerald-civic">
                          <FileCheck2 className="h-3.5 w-3.5" /> {featured.sourceCount} sources
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-ink group-hover:text-emerald-civic font-semibold">
                        Read explainer <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {/* Remaining grid */}
              {rest.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {rest.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/blog/${article.slug}`}
                      className="group flex flex-col rounded-sm border border-border bg-surface-elevated overflow-hidden hover:border-emerald-civic transition-colors"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF9F5]">
                        <Image
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[2px] bg-[#071C33]/90 text-[#FAF8F3] font-mono text-[10px]">
                          {article.code}
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-civic font-semibold">
                              {article.category}
                            </span>
                            {article.verdict && (
                              <span
                                className={`px-2 py-0.5 rounded-full border font-mono text-[9px] ${VERDICT_STYLE[article.verdict]}`}
                              >
                                {article.verdict}
                              </span>
                            )}
                          </div>
                          <h3 className="font-serif text-xl font-bold text-ink leading-snug group-hover:text-emerald-civic transition-colors">
                            {article.title}
                          </h3>
                          <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-border flex items-center justify-between text-[11px] font-mono text-ink-muted">
                          <span>
                            {article.date} · {article.readTime}
                          </span>
                          <span className="text-emerald-civic">
                            {article.sourceCount} sources →
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Note on News Engine sync */}
          <div className="mt-16 rounded-sm border border-dashed border-emerald-civic/45 bg-surface p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-saffron-civic mb-1.5">
                How this journal stays unbiased
              </div>
              <h3 className="font-serif text-2xl font-bold text-ink">
                Every article starts inside the News Validator pipeline.
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                The same validated sources, primary documents, and bias checks power both
                the 30-second News Brief and the full Journal explainer.
              </p>
            </div>
            <Link
              href="/news-validator"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-sm bg-ink text-background dark:bg-emerald-civic dark:text-[#030B18] text-sm font-semibold shrink-0 hover:opacity-90 transition-opacity"
            >
              Open News Validator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
