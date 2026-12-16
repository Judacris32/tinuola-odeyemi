"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/** A thin line chart that draws itself and ends on a pulsing data point. Decorative. */
export function ChartLine({ className, delay = 0.4, color = "#C8102E" }: { className?: string; delay?: number; color?: string }) {
  const reduce = useReducedMotion();
  const d = "M0 230 C80 226 120 196 180 202 S280 236 340 198 S440 120 520 140 S640 170 700 112 S820 64 900 78 S1020 60 1080 20";
  return (
    <svg aria-hidden viewBox="0 0 1100 260" preserveAspectRatio="none" className={cn("pointer-events-none", className)} fill="none">
      <motion.path
        d={d}
        stroke={color}
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.4, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d={`${d} L1080 260 L0 260 Z`}
        fill={color}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 0.07 }}
        transition={{ duration: 1.2, delay: delay + 1.6 }}
      />
    </svg>
  );
}
