import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ValidationChecklist } from "@/components/home/ValidationChecklist";
import { images } from "@/content/images";
import { article } from "@/content/checklist";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Insights",
  description: "Tinuola Odeyemi's writing on data quality, validation and reliable reporting, including her ten-point data validation checklist.",
  alternates: { canonical: "/insights" },
};

const beliefs = [
  { title: "A beautiful dashboard can still be wrong", text: "Design matters, but it means nothing if the figures underneath haven't been checked." },
  { title: "Validation should be repeatable", text: "The same checks, in the same order, every time. Then the parts you can automate, you automate." },
  { title: "Trust is the real deliverable", text: "People act on reports. My job is to make sure what they act on is correct and traceable." },
];

export default function InsightsPage() {
  const medium = site.socials.find((s) => s.label === "Medium");
  return (
    <>
      <PageHero
        image={images.heroInsights}
        imageAlt="Printed reports with colourful charts and sticky notes on a desk beside a red mug"
        label="Insights"
        title="Notes on data you can *trust*"
        intro="What I've learned about accuracy, validation and reporting, written for analysts and the people who rely on their work."
        crumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
        status="green"
      />

      <Section tone="ivory" watermark="check">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-navy shadow-lift">
                <Image src={images.cardValidation} alt="A hand ticking rows on a printed spreadsheet beside a magnifying glass" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-5 top-5 rounded-full bg-amber px-3 py-1 text-xs font-bold text-navy">Featured article</span>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <StatusPill status="amber">
                  {article.outlet} · {article.date}
                </StatusPill>
                <h2 className="mt-6 font-display text-display-md font-semibold text-navy">{article.title}</h2>
                <p className="mt-6 text-lg leading-relaxed text-ink-soft">{article.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={article.href} external icon="external">
                    Read on Blueprint
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="peach" curve watermark="line">
        <Container>
          <SectionHeading
            label="The checklist in action"
            status="red"
            title="Ten checks before you *publish*"
            intro="The ten checks from the article. Scroll down and watch the report get cleared for publishing."
          />
          <div className="mt-16">
            <ValidationChecklist />
          </div>
        </Container>
      </Section>

      <Section tone="navy" curve watermark="mark">
        <Container>
          <SectionHeading dark label="What I believe" status="amber" title="Three ideas I keep *coming* back to" />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
            {beliefs.map((b) => (
              <StaggerItem key={b.title} className="h-full">
                <div className="hover-swap h-full rounded-[1.75rem] bg-navy-600 p-8 ring-1 ring-ivory/10 hover:bg-amber hover:text-navy">
                  <p className="font-display text-5xl leading-none text-signal">“</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug">{b.title}</h3>
                  <p className="mt-3 leading-relaxed opacity-80">{b.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          {medium && (
            <Reveal className="mx-auto mt-14 max-w-2xl rounded-[1.75rem] bg-ivory/[0.06] p-8 text-center ring-1 ring-ivory/10">
              <p className="font-display text-2xl font-semibold text-ivory">More writing on Medium</p>
              <p className="mt-2 text-navy-200">Follow along for more of my writing on data and analysis.</p>
              <div className="mt-6">
                <Button href={medium.href} external variant="light" icon="external">
                  Visit my Medium
                </Button>
              </div>
            </Reveal>
          )}
        </Container>
      </Section>
    </>
  );
}
