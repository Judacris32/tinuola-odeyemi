"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import type { ChartSpec } from "@/content/projects";
import { cn } from "@/lib/utils";
import { fmt } from "./format";

const R = 80;
function arcPath(a0: number, a1: number) {
  const p = (a: number) => [100 + R * Math.sin(a), 100 - R * Math.cos(a)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

export function DonutChart({ spec }: { spec: ChartSpec }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const total = spec.data.reduce((s, d) => s + d.value, 0);
  const gap = spec.data.length > 1 ? 0.035 : 0;
  let cursor = 0;
  const segs = spec.data.map((d) => {
    const a0 = (cursor / total) * Math.PI * 2;
    cursor += d.value;
    const a1 = (cursor / total) * Math.PI * 2;
    return { ...d, a0: a0 + gap / 2, a1: Math.max(a0 + gap / 2 + 0.01, a1 - gap / 2) };
  });
  const showPct = spec.unit !== "%";

  return (
    <div ref={ref} className="flex flex-col items-center gap-7">
      <div className="relative mx-auto aspect-square w-full max-w-[220px]">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-0" role="img" aria-label={`${spec.title}: ${spec.data.map((d) => `${d.label} ${fmt(d.value, spec)}`).join(", ")}`}>
          <circle cx="100" cy="100" r={R} fill="none" stroke="#0B1D3A" strokeOpacity="0.06" strokeWidth="26" />
          {segs.map((s, i) => (
            <motion.path
              key={s.label}
              d={arcPath(s.a0, s.a1)}
              fill="none"
              stroke={s.color ?? "#0B1D3A"}
              strokeWidth={active === i ? 32 : 26}
              strokeLinecap="butt"
              initial={reduce ? false : { pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{ opacity: active === null || active === i ? 1 : 0.35, transition: "opacity .3s, stroke-width .3s" }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            />
          ))}
        </svg>
        {spec.center && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="tabular font-display text-3xl font-semibold text-navy">{active !== null ? fmt(segs[active].value, spec) : spec.center.value}</span>
            <span className="mt-1 max-w-[7.5rem] text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {active !== null ? segs[active].label : spec.center.label}
            </span>
          </div>
        )}
      </div>
      <ul className="w-full space-y-1.5">
        {segs.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={cn(
                "hover-swap flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2 text-left text-sm",
                active === i ? "bg-navy text-ivory" : "text-ink hover:bg-navy hover:text-ivory",
              )}
            >
              <span className="flex items-center gap-2.5">
                <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: s.color }} />
                {s.label}
              </span>
              <span className="tabular font-bold">
                {fmt(s.value, spec)}
                {showPct && <span className="ml-1.5 font-medium opacity-60">({((s.value / total) * 100).toFixed(0)}%)</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
