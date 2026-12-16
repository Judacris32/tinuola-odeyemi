"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE, splitAccent, cn } from "@/lib/utils";

type Props = {
  text: string;
  dark?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3";
  delay?: number;
  immediate?: boolean; // animate on mount instead of on scroll
};

/** Heading whose words slide up from behind a mask. Wrap one word in *asterisks* for the accent style. */
export function SplitWords({ text, dark = false, className, as = "h2", delay = 0, immediate = false }: Props) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const parts = splitAccent(text);
  // Words keep a "glue" flag so punctuation right after an accent word (e.g. "*sense*?") gets no space before it.
  const words: { w: string; accent: boolean; glue: boolean }[] = [];
  let prevEndsWithSpace = true;
  parts.forEach((p) => {
    const touching = !prevEndsWithSpace && !/^\s/.test(p.text);
    p.text
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w, j) => words.push({ w, accent: p.accent, glue: j === 0 && touching }));
    prevEndsWithSpace = /\s$/.test(p.text);
  });

  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "-40px" } };

  return (
    <Tag className={className} initial={reduce ? false : "hidden"} {...trigger} transition={{ staggerChildren: 0.06, delayChildren: delay }}>
      <span className="sr-only">{text.replace(/\*/g, "")}</span>
      <span aria-hidden="true">
        {words.map(({ w, accent, glue }, i) => (
          <Fragment key={i}>
            {i > 0 && !glue && " "}
            <span className="inline-block overflow-hidden pb-[0.2em] -mb-[0.08em] align-bottom">
            <motion.span
              className={cn("inline-block", accent && (dark ? "accent-glow" : "accent-marker"))}
              variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}
            >
              {w}
            </motion.span>
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
