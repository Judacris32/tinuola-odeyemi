"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { ChartSpec } from "@/content/projects";
import { fmt } from "./format";

export function BarChart({ spec }: { spec: ChartSpec }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const max = Math.max(...spec.data.map((d) => d.value));

  return (
    <div ref={ref} role="img" aria-label={`${spec.title}: ${spec.data.map((d) => `${d.label} ${fmt(d.value, spec)}`).join(", ")}`}>
      <ul className="space-y-3" aria-hidden>
        {spec.data.map((d, i) => {
          const top = d.value === max;
          return (
            <li key={d.label} className="group grid grid-cols-[5.75rem_1fr_auto] items-center gap-3 text-sm sm:grid-cols-[7rem_1fr_auto]">
              <span className="truncate font-semibold text-ink-soft">{d.label}</span>
              <span className="relative h-7 overflow-hidden rounded-full bg-navy/[0.06]">
                <motion.span
                  className={`hover-swap absolute inset-y-0 left-0 rounded-full ${top ? "bg-signal group-hover:bg-amber" : "bg-navy group-hover:bg-amber"}`}
                  initial={reduce ? false : { width: 0 }}
                  animate={inView ? { width: `${Math.max(3, (d.value / max) * 100)}%` } : {}}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  style={reduce ? { width: `${Math.max(3, (d.value / max) * 100)}%` } : undefined}
                />
              </span>
              <span className="tabular min-w-[3.5rem] text-right font-bold text-navy">{fmt(d.value, spec)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
