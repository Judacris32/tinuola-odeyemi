"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { checklist } from "@/content/checklist";
import { cn } from "@/lib/utils";

function status(n: number) {
  if (n >= 10) return { text: "Ready to publish", tone: "text-emerald", bar: "bg-emerald", ring: "#0B6E4F" };
  if (n >= 7) return { text: "Almost ready", tone: "text-amber-700", bar: "bg-amber", ring: "#F08A24" };
  if (n >= 3) return { text: "Checks in progress", tone: "text-amber-700", bar: "bg-amber", ring: "#F08A24" };
  return { text: "Report on hold", tone: "text-signal", bar: "bg-signal", ring: "#C8102E" };
}

/** Pinned counter on the left, ten checks on the right. Each check ticks off as it scrolls past the middle of the screen. */
export function ValidationChecklist() {
  const [done, setDone] = useState<boolean[]>(() => checklist.map(() => false));
  const mark = useCallback((i: number) => setDone((d) => (d[i] ? d : d.map((v, j) => (j === i ? true : v)))), []);
  const count = done.filter(Boolean).length;
  const s = status(count);
  const C = 2 * Math.PI * 54;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      {/* Mobile: slim sticky progress bar */}
      <div className="sticky top-[70px] z-20 -mx-1 rounded-2xl bg-white/95 p-4 shadow-card ring-1 ring-navy/5 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between text-sm font-bold">
          <span className={s.tone}>{s.text}</span>
          <span className="tabular text-navy">{count} of 10 checks passed</span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-navy/10">
          <motion.div className={cn("h-full rounded-full", s.bar)} animate={{ width: `${count * 10}%` }} transition={{ duration: 0.5 }} />
        </div>
      </div>

      {/* Desktop: pinned report card */}
      <div className="hidden lg:block">
        <div className="sticky top-36 rounded-[2rem] bg-white p-10 shadow-card ring-1 ring-navy/5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">Report status</p>
          <div className="relative mx-auto mt-8 h-56 w-56">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#0B1D3A" strokeOpacity="0.07" strokeWidth="9" />
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke={s.ring}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={C}
                animate={{ strokeDashoffset: C * (1 - count / 10), stroke: s.ring }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="tabular font-display text-6xl font-semibold text-navy">{count}</span>
              <span className="text-sm font-semibold text-ink-muted">of 10 checks passed</span>
            </div>
          </div>
          <p className={cn("mt-8 text-center font-display text-2xl font-semibold transition-colors duration-500", s.tone)}>{s.text}</p>
          <div className="relative mt-6 h-16">
            <AnimatePresence>
              {count >= 10 && (
                <motion.div
                  className="absolute inset-0 mx-auto flex w-fit items-center gap-2 rounded-xl border-[3px] border-emerald px-5 font-display text-xl font-bold uppercase tracking-widest text-emerald"
                  initial={{ scale: 2.2, rotate: -14, opacity: 0 }}
                  animate={{ scale: 1, rotate: -6, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                >
                  ✓ Cleared
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ul className="space-y-4">
        {checklist.map((c, i) => (
          <CheckItem key={c.title} index={i} title={c.title} text={c.text} done={done[i]} onPass={mark} />
        ))}
      </ul>
    </div>
  );
}

function CheckItem({ index, title, text, done, onPass }: { index: number; title: string; text: string; done: boolean; onPass: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const passed = useInView(ref, { margin: "0px 0px -48% 0px", once: true });
  useEffect(() => {
    if (passed) onPass(index);
  }, [passed, index, onPass]);

  return (
    <li
      ref={ref}
      className={cn(
        "hover-swap group flex gap-5 rounded-3xl p-6 ring-1 md:p-7",
        done ? "bg-white ring-navy/5 shadow-card hover:bg-navy hover:text-ivory" : "bg-white/40 ring-navy/10 hover:bg-navy hover:text-ivory",
      )}
    >
      <span
        className={cn(
          "mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 transition-colors duration-500",
          done ? "border-emerald bg-emerald text-ivory" : "border-navy/25 text-transparent",
        )}
        aria-hidden
      >
        <motion.svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: done ? 1 : 0 }} transition={{ duration: 0.45 }} />
        </motion.svg>
      </span>
      <div>
        <h3 className="font-display text-xl font-semibold md:text-2xl">
          {title}
          <span className="sr-only">{done ? " (checked)" : ""}</span>
        </h3>
        <p className="mt-1.5 leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-navy-200">{text}</p>
      </div>
    </li>
  );
}
