"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Page transition: a red line sweeps across like a report refreshing, then content fades up. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-signal via-amber to-signal"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ scaleX: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }, opacity: { delay: 0.75, duration: 0.3 } }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[79] bg-navy"
        initial={{ clipPath: "inset(0 0 0 0)" }}
        animate={{ clipPath: "inset(0 0 0 100%)" }}
        transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1], delay: 0.05 }}
      >
        <div className="absolute inset-y-0 left-0 w-[3px] bg-amber" />
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.25 }}>
        {children}
      </motion.div>
    </>
  );
}
