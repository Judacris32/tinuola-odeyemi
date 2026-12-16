import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { images } from "@/content/images";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Power BI dashboards and analysis by Tinuola Odeyemi: real estate, historical budgets, bank credit and HR attrition.",
  alternates: { canonical: "/projects" },
};

const toolCount = ["Power BI", "Excel", "SQL"];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image={images.heroProjects}
        imageAlt="A row of monitors glowing with colourful dashboards in a dim office at night"
        label="Projects"
        title="Real data, real *questions*"
        intro="Four dashboards and the thinking behind them. Open any case study to see the full dashboard, the approach and what the data shows."
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        status="red"
      />

      <Section tone="navy" watermark="line">
        <Container>
          <Reveal>
            <dl className="mx-auto grid max-w-3xl grid-cols-3 gap-3 text-center">
              {[
                { v: String(projects.length), l: "case studies" },
                { v: String(toolCount.length), l: "core tools" },
                { v: "4", l: "industries covered" },
              ].map((s) => (
                <div key={s.l} className="flex flex-col-reverse rounded-2xl bg-ivory/[0.05] px-3 py-5 ring-1 ring-ivory/10">
                  <dt className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy-200">{s.l}</dt>
                  <dd className="tabular font-display text-4xl font-semibold text-amber">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Stagger className="mt-16 grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <StaggerItem key={p.slug}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section tone="peach" curve watermark="check">
        <Container>
          <SectionHeading
            label="About these dashboards"
            status="amber"
            title="The originals, plus a *closer* look"
            intro="Each case study shows the dashboard exactly as I built it in Power BI. Alongside it, key figures are redrawn as clean charts so they are easy to read on any screen."
          />
          <Reveal className="mt-10 flex justify-center">
            <Button href="https://www.datascienceportfol.io/tinuolaodeyemii" external icon="external" variant="secondary">
              Also on Data Science Portfolio
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
