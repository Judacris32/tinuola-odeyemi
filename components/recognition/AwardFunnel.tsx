"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { funnel } from "@/content/recognition";
import { CountUp } from "@/components/motion/CountUp";
import { cn } from "@/lib/utils";

/** 202 nominations narrowing to 1 winner. */
export function AwardFunnel({ dark = false }: { dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const max = funnel[0].value;
  const colors = ["bg-navy-300", "bg-amber", "bg-signal"];
  return (
    <div ref={ref} className="space-y-4" role="img" aria-label="Titans of Tech Africa Awards 2025, Emerging Data Analyst category: 202 nominations, 88 shortlisted, 1 winner">
      {funnel.map((f, i) => (
        <div key={f.label} className="flex flex-col items-center" aria-hidden>
          <motion.div
            className={cn("flex h-16 items-center justify-center rounded-2xl md:h-[4.5rem]", colors[i])}
            initial={reduce ? false : { width: "6%" }}
            animate={inView ? { width: `${Math.max(16, (f.value / max) * 100)}%` } : {}}
            transition={{ duration: 1.2, delay: i * 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={reduce ? { width: `${Math.max(16, (f.value / max) * 100)}%` } : undefined}
          >
            <span className={cn("tabular font-display text-3xl font-semibold", i === 0 ? "text-navy" : i === 1 ? "text-navy" : "text-ivory")}>
              <CountUp to={f.value} />
            </span>
          </motion.div>
          <span className={cn("mt-1.5 text-xs font-bold uppercase tracking-[0.18em]", dark ? "text-navy-200" : "text-ink-muted")}>{f.label}</span>
        </div>
      ))}
    </div>
  );
}
