import Image from "next/image";

interface BrandLogoProps {
  compact?: boolean;
  forceDark?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, forceDark = false, className = "" }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative h-9 w-9 shrink-0 flex items-center justify-center">
        {forceDark ? (
          <Image
            src="/brand/civic-icon-dark.png"
            alt="Civic Vigilance mark"
            width={36}
            height={36}
            className="h-9 w-auto object-contain"
            priority
          />
        ) : (
          <>
            <Image
              src="/brand/civic-icon-color.png"
              alt="Civic Vigilance mark"
              width={36}
              height={36}
              className="h-9 w-auto object-contain dark:hidden"
              priority
            />
            <Image
              src="/brand/civic-icon-dark.png"
              alt="Civic Vigilance mark"
              width={36}
              height={36}
              className="h-9 w-auto object-contain hidden dark:block"
              priority
            />
          </>
        )}
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-serif text-[17px] font-bold tracking-[0.04em] ${
              forceDark ? "text-[#F4F6FA]" : "text-ink"
            }`}
          >
            CIVIC VIGILANCE
          </span>
          <span
            className={`mt-1 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] ${
              forceDark ? "text-[#2AD38F]" : "text-emerald-civic"
            }`}
          >
            <span
              className={`h-px w-3 ${
                forceDark ? "bg-[#F5A623]" : "bg-saffron-civic"
              }`}
              aria-hidden="true"
            />
            The People&apos;s Voice
          </span>
        </span>
      )}
    </span>
  );
}
export default BrandLogo;
