import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { ButtonIcon } from "@/components/ui/Button";
import { AwardFunnel } from "@/components/recognition/AwardFunnel";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { images } from "@/content/images";
import { awards, press } from "@/content/recognition";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Recognition",
  description:
    "Emerging Data Analyst of the Year 2025 at the Titans of Tech Africa Awards and Most Promising Data Analytics Professional at the 10th Nigeria Technology Awards.",
  alternates: { canonical: "/recognition" },
};

export default function RecognitionPage() {
  return (
    <>
      <PageHero
        image={images.heroRecognition}
        imageAlt="Crystal award trophies on a red velvet table in front of a spotlit stage"
        label="Recognition"
        title="Two awards in two *years*"
        intro="Judged recognition for my work in data analytics, and the press coverage that followed."
        crumbs={[{ label: "Home", href: "/" }, { label: "Recognition" }]}
        status="amber"
      />

      {awards.map((a, i) => (
        <Section key={a.id} tone={i === 0 ? "ivory" : "peach"} curve={i > 0} watermark={i === 0 ? "bars" : "donut"}>
          <Container>
            <div className={cn("grid items-center gap-12 lg:grid-cols-2 lg:gap-20", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
              <Reveal className="mx-auto w-full max-w-md">
                <div className="relative overflow-hidden rounded-[2rem] bg-navy p-4 shadow-lift">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sand">
                    <Image src={a.image} alt={a.imageAlt} fill placeholder="blur" sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover" />
                  </div>
                  <p className="px-2 pb-1 pt-4 text-center text-sm font-semibold text-navy-200">The trophy · {a.year}</p>
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <StatusPill status={i === 0 ? "green" : "amber"}>
                    {a.year} · {a.body}
                  </StatusPill>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 className="mt-6 font-display text-display-md font-semibold text-navy">{a.title}</h2>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-5 text-lg leading-relaxed text-ink-soft">{a.text}</p>
                  <dl className="mt-8 grid gap-3 sm:grid-cols-2">
                    <div className="hover-swap rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory">
                      <dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-signal">Presented</dt>
                      <dd className="mt-1.5 font-semibold">{a.date}</dd>
                    </div>
                    <div className="hover-swap rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory">
                      <dt className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-signal">Venue</dt>
                      <dd className="mt-1.5 font-semibold">{a.venue}</dd>
                    </div>
                  </dl>
                </Reveal>
                {i === 0 && (
                  <Reveal delay={0.15} className="mt-8 rounded-[1.75rem] bg-white p-7 shadow-card ring-1 ring-navy/5">
                    <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-ink-muted">How the category narrowed</p>
                    <AwardFunnel />
                  </Reveal>
                )}
              </div>
            </div>
          </Container>
        </Section>
      ))}

      <Section tone="navy" curve watermark="line">
        <Container>
          <SectionHeading dark label="In the press" status="red" title="What they *wrote*" intro="Coverage of the awards, and an article I wrote. Each opens on the publisher's site." />
          <Stagger className="mt-16 grid gap-5 md:grid-cols-3">
            {press.map((p) => (
              <StaggerItem key={p.href} className="h-full">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover-swap flex h-full flex-col rounded-[1.75rem] bg-navy-600 p-7 ring-1 ring-ivory/10 hover:bg-ivory hover:text-navy"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xl font-semibold italic text-amber-300 transition-colors duration-500 group-hover:text-signal">{p.outlet}</span>
                    <span className="rounded-full bg-ivory/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider transition-colors duration-500 group-hover:bg-navy group-hover:text-ivory">
                      {p.kind}
                    </span>
                  </div>
                  <p className="mt-5 flex-1 font-display text-xl font-semibold leading-snug">{p.title}</p>
                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-ivory/10 pt-5 transition-colors duration-500 group-hover:border-navy/10">
                    <div className="text-sm">
                      <p className="font-semibold">{p.date}</p>
                      <p className="text-navy-200 transition-colors duration-500 group-hover:text-ink-muted">{p.byline}</p>
                    </div>
                    <span className="hover-swap grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ivory text-navy group-hover:bg-signal group-hover:text-ivory">
                      <ButtonIcon icon="external" />
                    </span>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>
    </>
  );
}
