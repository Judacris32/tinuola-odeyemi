import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { StatusPill } from "./StatusPill";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { ChartLine } from "./ChartLine";

type Props = {
  image: StaticImageData;
  imageAlt: string;
  label: string;
  title: string;
  intro?: string;
  crumbs: { label: string; href?: string }[];
  status?: "red" | "amber" | "green";
  children?: React.ReactNode;
};

/** Inner page hero: full background image, strong overlay, centred breadcrumb, label, title and intro. */
export function PageHero({ image, imageAlt, label, title, intro, crumbs, status = "amber", children }: Props) {
  return (
    <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-navy pb-24 pt-44 text-ivory md:min-h-[72vh]">
      <Image src={image} alt={imageAlt} fill priority placeholder="blur" sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/70 to-navy/90" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(11,29,58,0.15),rgba(11,29,58,0.75))]" />
      <ChartLine className="absolute inset-x-0 bottom-0 -z-10 h-[16%] w-full opacity-80 md:h-[38%]" delay={0.8} />
      <Container className="text-center">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-center gap-2 text-sm text-navy-200">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="hover-swap rounded-full px-2 py-0.5 hover:bg-amber hover:text-navy">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ivory">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <span className="text-amber">/</span>}
              </span>
            ))}
          </nav>
          <StatusPill dark status={status}>
            {label}
          </StatusPill>
        </Reveal>
        <SplitWords as="h1" immediate delay={0.2} text={title} dark className="mx-auto mt-7 max-w-4xl font-display text-display-xl font-semibold text-ivory" />
        {intro && (
          <Reveal delay={0.5}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-navy-200 md:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  );
}
