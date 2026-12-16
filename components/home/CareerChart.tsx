"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { career } from "@/content/career";
import { cn } from "@/lib/utils";

const W = 1000;
const H = 300;
const ys = [262, 238, 178, 158, 128, 104, 70, 30];
const pts = career.map((_, i) => ({ x: 40 + (i * (W - 80)) / (career.length - 1), y: ys[i] ?? 30 }));

// Smooth curve through points (Catmull-Rom converted to Bezier)
function smoothPath(p: { x: number; y: number }[]) {
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
}
const line = smoothPath(pts);
const kindColor = { role: "#FBF6EE", award: "#F08A24", milestone: "#F9DDE1" } as const;
const kindLabel = { role: "Role", award: "Award", milestone: "Milestone" } as const;

/** Career timeline drawn as a rising line chart. Each milestone is a data point. */
export function CareerChart() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(career.length - 1);
  const m = career[active];

  return (
    <div ref={ref}>
      {/* Desktop chart */}
      <div className="hidden md:block">
        <div className="relative">
          <svg viewBox={`0 0 ${W} ${H + 20}`} className="block w-full overflow-visible">
            {[60, 140, 220, 300].map((y) => (
              <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="#FBF6EE" strokeOpacity="0.08" strokeDasharray="4 8" />
            ))}
            <motion.path
              d={`${line} L${pts[pts.length - 1].x} ${H} L${pts[0].x} ${H} Z`}
              fill="url(#careerFill)"
              initial={reduce ? false : { opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.6, duration: 1 }}
            />
            <defs>
              <linearGradient id="careerFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F08A24" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#F08A24" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d={line}
              fill="none"
              stroke="#F08A24"
              strokeWidth="3"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            />
            {pts.map((p, i) => {
              const c = career[i];
              const isOn = i === active;
              return (
                <motion.g
                  key={c.date}
                  className="cursor-pointer"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.2, duration: 0.4 }}
                  aria-hidden
                >
                  <circle cx={p.x} cy={p.y} r="22" fill="transparent" />
                  <circle cx={p.x} cy={p.y} r={isOn ? 18 : 13} fill="#F08A24" fillOpacity={isOn ? 0.3 : 0.12} style={{ transition: "r .3s, fill-opacity .3s" }} />
                  <circle cx={p.x} cy={p.y} r={isOn ? 10 : 7} fill={kindColor[c.kind]} stroke="#06422F" strokeWidth="2.5" style={{ transition: "r .3s" }} />
                </motion.g>
              );
            })}
          </svg>
        </div>
        <div className="mt-6 grid grid-cols-8 gap-2 text-center">
          {career.map((c, i) => (
            <button
              key={c.date}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={cn("hover-swap rounded-full px-2 py-1.5 text-xs font-bold", i === active ? "bg-amber text-navy" : "text-navy-200 hover:bg-ivory hover:text-navy")}
            >
              {c.date}
            </button>
          ))}
        </div>
        <div className="relative mx-auto mt-10 min-h-[190px] max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl bg-ivory/[0.06] p-8 text-center ring-1 ring-ivory/10"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-ivory/10 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: kindColor[m.kind] }} />
                {kindLabel[m.kind]} · {m.date}
              </span>
              <h3 className="mt-4 font-display text-3xl font-semibold text-ivory">{m.title}</h3>
              <p className="mt-1 font-semibold text-amber-300">{m.org}</p>
              <p className="mt-3 text-navy-200">{m.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <ol className="relative space-y-5 border-l-2 border-amber/50 pl-7 md:hidden">
        {career.map((c, i) => (
          <motion.li
            key={c.date}
            className="relative rounded-2xl bg-ivory/[0.06] p-5 ring-1 ring-ivory/10"
            initial={reduce ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.03 }}
          >
            <span className="absolute -left-[39px] top-6 h-4 w-4 rounded-full ring-4 ring-emerald-800" style={{ background: kindColor[c.kind] }} />
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-amber-300">
              {kindLabel[c.kind]} · {c.date}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">{c.title}</h3>
            <p className="text-sm font-semibold text-amber-300">{c.org}</p>
            <p className="mt-2 text-sm text-navy-200">{c.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
