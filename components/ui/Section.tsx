import type { ReactNode } from "react";
import { cn, toneBg, toneHex, type Tone } from "@/lib/utils";
import { Watermark, type WatermarkKind } from "./Watermark";

type Props = {
  children: ReactNode;
  tone?: Tone;
  curve?: boolean; // soft chart-line edge rising into the section above
  watermark?: WatermarkKind;
  className?: string;
  id?: string;
  pad?: "default" | "tight" | "none";
};

const pads = { default: "py-20 md:py-28 lg:py-32", tight: "py-14 md:py-20", none: "" };

export function Section({ children, tone = "ivory", curve, watermark, className, id, pad = "default" }: Props) {
  const dark = tone === "navy" || tone === "emerald";
  return (
    <section id={id} className={cn("relative", toneBg[tone], pads[pad], className)}>
      {curve && <CurveEdge fill={toneHex[tone]} line={dark ? "#F08A24" : "#C8102E"} />}
      {watermark && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Watermark kind={watermark} className={dark ? "text-ivory" : "text-navy"} />
        </div>
      )}
      <div className="relative">{children}</div>
    </section>
  );
}

/** A soft line-chart curve that overlaps the previous section. */
function CurveEdge({ fill, line }: { fill: string; line: string }) {
  const d = "M0 52 C140 50 230 18 380 26 S620 56 780 38 S1050 4 1200 16 S1370 40 1440 30";
  return (
    <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="pointer-events-none absolute left-0 top-0 h-[34px] w-full -translate-y-[calc(100%-1px)] md:h-[54px]">
      <path d={`${d} L1440 60 L0 60 Z`} fill={fill} />
      <path d={d} fill="none" stroke={line} strokeWidth="2" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
