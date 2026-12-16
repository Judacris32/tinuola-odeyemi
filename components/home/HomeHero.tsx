"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { images } from "@/content/images";
import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import { ChartLine } from "@/components/ui/ChartLine";
import { SplitWords } from "@/components/motion/SplitWords";
import { CountUp } from "@/components/motion/CountUp";
import { EASE } from "@/lib/utils";

const alts = [
  "A desk at dusk with a laptop and monitor showing colourful charts, an open notebook and a lamp",
  "A dark home office at dusk with dashboards glowing on a monitor and laptop beside a city window",
  "A leather chair with a red throw beside a desk with dashboards on screen at night",
];

export function HomeHero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((v) => (v + 1) % images.heroSlides.length), 6500);
    return () => window.clearInterval(t);
  }, [reduce]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-navy pt-40 text-ivory">
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1.02 }} transition={{ duration: 8, ease: "linear" }}>
            <Image src={images.heroSlides[i]} alt={alts[i]} fill priority={i === 0} placeholder="blur" sizes="100vw" className="object-cover object-[50%_60%]" />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/75 via-navy/55 to-navy/95" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(11,29,58,0.55),rgba(11,29,58,0.2)_55%,rgba(11,29,58,0.7))]" />
      <ChartLine className="absolute inset-x-0 bottom-28 -z-10 h-[16%] w-full opacity-70 md:bottom-24 md:h-[45%] md:opacity-100" delay={0.9} />

      <Container className="text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}>
          <StatusPill dark status="green">
            Team Lead, Data Analytics · Abuja
          </StatusPill>
        </motion.div>
        <SplitWords
          as="h1"
          immediate
          delay={0.25}
          dark
          text="Turning raw data into decisions people *trust*"
          className="mx-auto mt-8 max-w-5xl font-display text-display-xl font-semibold text-ivory"
        />
        <motion.p
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-navy-200 md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
        >
          I&apos;m Tinuola Odeyemi. I clean, check and shape messy business data into dashboards and reports that managers can act on with confidence.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 1 }}
        >
          <Button href="/projects">See my work</Button>
          <Button href="/contact" variant="outline-dark">
            Let&apos;s talk
          </Button>
        </motion.div>
      </Container>

      {/* Report-style strip of real numbers */}
      <motion.div
        className="mt-auto pt-16"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 1.25 }}
      >
        <Container>
          <div className="grid grid-cols-3 divide-x divide-ivory/15 rounded-t-3xl border border-b-0 border-ivory/15 bg-navy/60 backdrop-blur-md">
            {[
              { to: 2, suffix: "+", label: "Years in data analytics", color: "text-ivory" },
              { to: 2, suffix: "", label: "National tech awards", color: "text-amber" },
              { to: 10, suffix: "", label: "Checks before every report", color: "text-ivory" },
            ].map((s) => (
              <div key={s.label} className="px-3 py-5 text-center md:px-6 md:py-6">
                <p className={`tabular font-display text-3xl font-semibold md:text-5xl ${s.color}`}>
                  <CountUp to={s.to} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-[0.68rem] font-semibold uppercase leading-snug tracking-[0.12em] text-navy-200 md:text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </motion.div>
    </section>
  );
}
