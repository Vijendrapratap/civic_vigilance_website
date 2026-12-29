import Image from "next/image";

export default function BrandArchiveStrip() {
  return (
    <section className="py-16 md:py-20 bg-background border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Brand Emblem Archive
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink mt-1">
              One eye for facts. One pin for your street. Three people for community.
            </h3>
          </div>
          <p className="text-xs font-mono text-ink-muted">
            Daylight · Midnight · Press &amp; Motion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <figure className="rounded-sm border border-border bg-[#FAF9F5] p-6 flex flex-col justify-between min-h-[196px]">
            <div className="flex-1 flex items-center justify-center">
              <Image
                src="/brand/civic-lockup-light.png"
                alt="Civic Vigilance daylight horizontal logo lockup"
                width={320}
                height={110}
                className="w-full max-w-[260px] h-auto object-contain"
              />
            </div>
            <figcaption className="mt-4 pt-3 border-t border-[#071C33]/12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A5B6E]">
              <span>Daylight Edition</span>
              <span className="text-[#0B8E6E]">Primary</span>
            </figcaption>
          </figure>

          <figure className="rounded-sm border border-border bg-[#030B18] p-4 flex flex-col justify-between min-h-[196px]">
            <div className="flex-1 flex items-center justify-center">
              <Image
                src="/brand/civic-midnight-poster.webp"
                alt="Civic Vigilance midnight edition brand badge"
                width={200}
                height={200}
                className="h-32 w-32 object-contain rounded-sm"
              />
            </div>
            <figcaption className="mt-2 pt-3 border-t border-white/12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#9DB0C6]">
              <span>Midnight Edition</span>
              <span className="text-[#2AD38F]">Dark Theme</span>
            </figcaption>
          </figure>

          <figure className="rounded-sm border border-border bg-[#FFFFFF] p-6 flex flex-col justify-between min-h-[196px]">
            <div className="flex-1 flex items-center justify-center gap-6">
              <Image
                src="/brand/civic-mark-circle.webp"
                alt="Civic Vigilance circular press emblem"
                width={96}
                height={96}
                className="h-22 w-22 object-contain"
              />
              <Image
                src="/brand/civic-mark-animated.webp"
                alt="Civic Vigilance animated iris pin"
                width={96}
                height={96}
                unoptimized
                className="h-22 w-22 object-contain"
              />
            </div>
            <figcaption className="mt-4 pt-3 border-t border-[#071C33]/12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#4A5B6E]">
              <span>Press &amp; Motion Marks</span>
              <span className="text-[#D98212]">Live Iris</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
