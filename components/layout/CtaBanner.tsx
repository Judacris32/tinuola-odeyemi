"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/content/images";

/** Contained call-to-action banner shown above the footer on every page except Contact. */
export function CtaBanner() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <section className="bg-ivory pb-20 pt-6 md:pb-28">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-navy px-6 py-16 text-center text-ivory md:rounded-[2.5rem] md:px-16 md:py-24">
          <Image src={images.ctaBg} alt="" fill placeholder="blur" sizes="(min-width: 1280px) 1200px, 100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/85 via-navy/80 to-navy/95" />
          <Reveal>
            <div className="mx-auto mb-7 h-20 w-20 overflow-hidden rounded-full ring-4 ring-amber/70">
              <Image src={images.portraitOrange} alt="Tinuola Odeyemi" placeholder="blur" sizes="80px" className="h-full w-full object-cover object-top" />
            </div>
          </Reveal>
          <SplitWords text="Got data that needs to make *sense*?" dark className="mx-auto max-w-3xl font-display text-display-lg font-semibold" />
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-navy-200">
              Hiring for an analytics role, or need a dashboard your team will actually use? I&apos;d love to hear what you&apos;re working on.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact">Let&apos;s talk</Button>
              <CopyEmail variant="dark" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
