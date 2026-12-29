import type { Metadata } from "next";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { ScrollProgressRule } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms of Service — Civic Vigilance",
  description:
    "Terms governing your use of Civic Vigilance, including community reporting rules, the News Validator, the Civic Journal, and contact details.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <ScrollProgressRule />
      <Navigation />

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic mb-3">
          Legal &amp; Community Standards
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-ink tracking-[-0.02em]">
          Terms of Service
        </h1>
        <p className="mt-3 font-mono text-xs text-ink-muted pb-8 border-b border-border">
          Last updated:{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-ink-muted">
          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the Civic Vigilance website, mobile application, News
              Validator, or Civic Journal (&ldquo;Services&rdquo;), you agree to be bound by
              these Terms of Service and our{" "}
              <Link
                href="/privacy-policy"
                className="text-emerald-civic underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              . If you do not agree, please discontinue use of the Services.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              2. Nature of the Platform
            </h2>
            <p>
              Civic Vigilance is an independent, community-powered civic amplification and
              informational platform. We are <strong className="text-ink">not</strong> a
              government portal, municipal authority, emergency helpline, or official
              complaint-resolution department. We do not guarantee that any public authority
              will respond to or resolve an issue shared via our Services. For life-safety
              or urgent emergencies, always contact official emergency services directly.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              3. Responsible Community Reporting
            </h2>
            <p className="mb-3">
              When creating posts, drafts, comments, or sharing content that tags public
              authorities on social media, you agree to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Submit truthful, good-faith observations grounded in real locations.</li>
              <li>
                Avoid uploading hate speech, defamatory accusations, threats, targeted
                harassment, explicit imagery, or personal identifying information of private
                individuals or minors without consent.
              </li>
              <li>
                Refrain from fabricating evidence, manipulating images, or impersonating
                officials, journalists, or other citizens.
              </li>
              <li>
                Understand that content tagged to public social networks (such as X) is
                also governed by those third-party platforms&apos; terms and policies.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              4. News Validator &amp; Civic Journal Disclaimer
            </h2>
            <p>
              The News Validator and connected Civic Journal aim to synthesize publicly
              available sources into concise, neutral summaries for informational purposes
              only. Automated checks and editorial drafts can still miss breaking updates or
              source corrections, and nothing published constitutes legal, financial, or
              professional advice. Interactive previews marked as &ldquo;Sample&rdquo; or
              &ldquo;Illustrative&rdquo; demonstrate upcoming features and do not represent
              live real-time feeds.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              5. Voluntary Contributions &amp; Donations
            </h2>
            <p>
              All core Civic Vigilance features are intended to remain free to citizens. Any
              voluntary contribution or donation helps support hosting, engineering, and
              verification operations and does not grant editorial control, advertising
              placement, data access, or ownership equity in the project.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              6. Moderation &amp; Enforcement
            </h2>
            <p>
              We reserve the right to review, hide, remove, or restrict any content or
              account that violates these Terms, risks harm to private individuals, or
              attempts to misuse the platform for spam or coordinated manipulation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              7. Intellectual Property
            </h2>
            <p>
              Civic Vigilance brand marks, website design, original illustrations, and
              editorial summaries remain the property of Civic Vigilance or their respective
              creators. You retain rights to photos and notes you originally create while
              granting Civic Vigilance a limited license to display, format, and share them
              as part of operating the Services you use.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              8. Limitation of Liability &amp; Governing Law
            </h2>
            <p>
              To the maximum extent permitted by law, the Services are provided &ldquo;as
              is&rdquo; without warranties of uninterrupted availability, completeness, or
              outcomes. Civic Vigilance shall not be liable for indirect or consequential
              damages arising from reliance on community posts, third-party links, or
              external authority actions. These Terms are governed by the laws of India,
              with primary place of operation in Lucknow, Uttar Pradesh.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              9. Changes to These Terms
            </h2>
            <p>
              We may update these Terms as the platform, Android app, and News Validator
              evolve. Continued use after updates are posted constitutes acceptance of the
              revised Terms.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">10. Contact Us</h2>
            <p className="mb-3">
              Questions regarding these Terms of Service or platform governance can be sent
              directly to:
            </p>
            <div className="rounded-sm border border-border bg-surface p-5 space-y-1">
              <p className="font-serif text-lg font-bold text-ink">Civic Vigilance</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:contact@civicvigilance.com"
                  className="text-emerald-civic underline underline-offset-4"
                >
                  contact@civicvigilance.com
                </a>
              </p>
              <p>Office: Lucknow, Uttar Pradesh, India</p>
            </div>
          </section>
        </div>
      </article>

      <Footer />
      <BackToTop />
    </main>
  );
}
