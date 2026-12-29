import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileCheck2, Scale, Radio, Clock } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { ScrollProgressRule } from "@/components/MotionPrimitives";
import { JOURNAL_ARTICLES } from "@/lib/editorial";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found — Civic Vigilance" };
  return {
    title: `${article.title} — Civic Vigilance Journal`,
    description: article.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollProgressRule />
      <Navigation />

      <article className="pt-28 pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted hover:text-emerald-civic transition-colors mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Journal
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-[11px] uppercase tracking-[0.12em]">
            <span className="text-saffron-civic font-semibold">{article.category}</span>
            <span className="text-border">·</span>
            <span className="text-ink-muted">{article.code}</span>
            <span className="text-border">·</span>
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <Clock className="h-3.5 w-3.5" /> {article.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-[-0.02em] text-ink leading-[1.08]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg text-ink-muted leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-8 rounded-sm border border-border bg-[#FAF9F5] p-2.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Connected News Validator Summary Box */}
          <div className="mt-8 rounded-sm border border-emerald-civic/35 bg-emerald-civic/[0.06] p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-civic font-semibold">
                <Radio className="h-3.5 w-3.5" />
                Connected News Validator Brief
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-muted">
                <FileCheck2 className="h-3.5 w-3.5 text-emerald-civic" />
                {article.sourceCount} sources checked (sample)
              </span>
            </div>
            <p className="font-serif text-lg sm:text-xl leading-relaxed text-ink">
              {article.plainBrief}
            </p>
            <div className="pt-3 border-t border-emerald-civic/20 flex items-start gap-2 text-xs sm:text-sm text-ink-muted">
              <Scale className="h-4 w-4 text-saffron-civic shrink-0 mt-0.5" />
              <span>
                <strong className="text-ink">Bias &amp; opinion note: </strong>
                {article.biasNote}
              </span>
            </div>
          </div>

          {/* Long-form body */}
          <div className="mt-10 space-y-8 text-base leading-[1.75] text-ink/90">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-3">
                  {section.heading}
                </h2>
                <p>{section.body}</p>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 pl-1">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-ink">
                        <span className="text-emerald-civic font-mono shrink-0">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Cross-link back to News Validator */}
          <div className="mt-12 pt-8 border-t border-dashed border-border flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/news-validator"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-civic hover:underline underline-offset-4"
            >
              Inspect inside the News Validator
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#support"
              className="text-xs font-mono uppercase tracking-[0.1em] text-ink-muted hover:text-ink underline decoration-dashed underline-offset-4"
            >
              Support independent journalism
            </Link>
          </div>
        </div>

        {/* Related Dispatches */}
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-border">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted mb-6">
            More from the Journal
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group p-5 rounded-sm border border-border bg-surface-elevated hover:border-emerald-civic transition-colors"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-civic">
                  {r.category} · {r.readTime}
                </span>
                <h3 className="font-serif text-xl font-bold text-ink mt-1.5 group-hover:text-emerald-civic transition-colors">
                  {r.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <Footer />
      <BackToTop />
    </main>
  );
}
