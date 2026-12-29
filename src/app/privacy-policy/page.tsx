import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />

      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-civic mb-3">
          Legal &amp; Transparency
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-ink tracking-[-0.02em]">
          Privacy Policy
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
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">1. Introduction</h2>
            <p className="mb-3">
              Welcome to Civic Vigilance (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). We are
              committed to protecting your privacy and handling community data responsibly.
              This policy explains how information is collected, used, and safeguarded across
              civicvigilance.com and related Civic Vigilance tools.
            </p>
            <p>
              Please read this policy carefully. If you do not agree with these terms, please
              avoid submitting personal information through the platform.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              2. Information We Collect
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-ink">Voluntary Details:</strong> Information you choose to
                share when submitting an issue report or contacting us, such as name, email, or
                issue descriptions.
              </li>
              <li>
                <strong className="text-ink">Basic Technical Data:</strong> Standard browser and
                device metadata needed to keep the site reliable and secure.
              </li>
              <li>
                <strong className="text-ink">Location Context:</strong> Optional geo-location
                details provided when tagging a local civic issue in mobile workflows.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              3. How Information Is Used
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Organizing and displaying civic issue reports and status updates.</li>
              <li>Improving reliability, accessibility, and news-validation workflows.</li>
              <li>Preventing spam, abuse, and fabricated submissions.</li>
              <li>Responding to direct questions and community feedback.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">
              4. Interactive Website Previews
            </h2>
            <p>
              Interactive sandboxes on the landing page (such as the sample Street Dispatch Form
              and News Validator preview) run strictly inside your browser and do not transmit or
              permanently store submitted entries on a remote server.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">5. Security</h2>
            <p>
              We use reasonable administrative and technical safeguards to protect information.
              No online transmission method is 100% immune to risk, so please avoid sharing
              sensitive personal identifiers inside public issue notes.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-3">6. Contact</h2>
            <p className="mb-3">
              For privacy questions, data removal requests, or reporting concerns, please
              reach out to our team directly:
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
