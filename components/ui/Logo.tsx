import { cn } from "@/lib/utils";

type Tone = "navy" | "ivory" | "mono";

/** Donut-chart monogram: a T inside a ring with one highlighted segment. */
export function LogoMark({ tone = "navy", className }: { tone?: Tone; className?: string }) {
  const fg = tone === "navy" ? "#0B1D3A" : tone === "ivory" ? "#FBF6EE" : "currentColor";
  const acc = tone === "mono" ? "currentColor" : "#C8102E";
  const dot = tone === "mono" ? "currentColor" : "#F08A24";
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M168.47 114.55A70 70 0 1 1 83.07 32.08" fill="none" stroke={fg} strokeWidth="23" strokeLinecap="round" />
      <path d="M116.93 32.08A70 70 0 0 1 167.92 83.07" fill="none" stroke={acc} strokeWidth="23" strokeLinecap="round" />
      <rect x="61" y="61" width="78" height="19" rx="9.5" fill={fg} />
      <rect x="90.5" y="61" width="19" height="81" rx="9.5" fill={fg} />
      <circle cx="167.92" cy="83.07" r="6.5" fill={dot} />
    </svg>
  );
}

export function LogoLockup({ dark = false, compact = false, className }: { dark?: boolean; compact?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark tone={dark ? "ivory" : "navy"} className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display font-semibold", compact ? "text-[1.15rem]" : "text-[1.3rem]", dark ? "text-ivory" : "text-navy")}>
          Tinuola <span className="italic">Odeyemi</span>
        </span>
        <span className={cn("mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.28em]", dark ? "text-amber" : "text-signal")}>
          Data analytics
        </span>
      </span>
    </span>
  );
}
