import { cn } from "@/lib/utils";
import { LogoMark } from "./Logo";

export type WatermarkKind = "line" | "donut" | "check" | "bars" | "mark";

/** Faded decorative shapes that sit behind section content. */
export function Watermark({ kind, className }: { kind: WatermarkKind; className?: string }) {
  const base = "pointer-events-none absolute select-none opacity-[0.06]";
  if (kind === "mark")
    return (
      <div aria-hidden className={cn(base, "-right-24 top-10 h-[520px] w-[520px]", className)}>
        <LogoMark tone="mono" className="h-full w-full" />
      </div>
    );
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn(base, "h-[460px] w-[460px]", positions[kind], className)} fill="none">
      {kind === "line" && (
        <>
          <path d="M0 330 C60 320 80 250 130 260 S200 300 240 210 S320 120 400 60" stroke="currentColor" strokeWidth="14" strokeLinecap="round" />
          <circle cx="400" cy="60" r="16" fill="currentColor" />
        </>
      )}
      {kind === "donut" && (
        <>
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="48" strokeDasharray="640 300" />
          <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="48" strokeDasharray="200 800" strokeDashoffset="-700" />
        </>
      )}
      {kind === "check" && <path d="M40 210 L160 330 L370 70" stroke="currentColor" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "bars" && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={20 + i * 76} y={330 - (i + 1) * 58} width="52" height={(i + 1) * 58 + 40} rx="26" fill="currentColor" />
          ))}
        </>
      )}
    </svg>
  );
}

const positions: Record<Exclude<WatermarkKind, "mark">, string> = {
  line: "-left-20 bottom-0",
  donut: "-right-28 -top-16",
  check: "-left-24 top-24",
  bars: "-right-16 bottom-6",
};
