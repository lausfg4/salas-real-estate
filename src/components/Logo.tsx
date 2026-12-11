import Link from "next/link";

interface LogoProps {
  dark?: boolean;
  compact?: boolean;
}

export function Logo({ dark = false, compact = false }: LogoProps) {
  return (
    <Link href="/" className="inline-flex items-center gap-3 group focus:outline-none">
      <span
        className={`block bg-champagne shrink-0 transition-transform duration-300 group-hover:scale-y-105 ${
          compact ? "w-[2.5px] h-8" : "w-[3px] h-10"
        }`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.1em] ${
            compact ? "text-lg" : "text-[22px]"
          } ${dark ? "text-ivory" : "text-emerald-deep"}`}
        >
          SALAS
        </span>
        <span
          className={`font-sans font-semibold text-champagne tracking-[0.22em] mt-1 ${
            compact ? "text-[7.5px]" : "text-[8.5px]"
          }`}
        >
          REAL ESTATE &amp; DESIGN
        </span>
      </span>
    </Link>
  );
}
