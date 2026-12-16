import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { StatusPill } from "@/components/ui/StatusPill";
import { ToolTag } from "@/components/ui/ToolTag";
import { ReportFrame } from "@/components/ui/ReportFrame";
import { ButtonIcon } from "@/components/ui/Button";
import { ChartLine } from "@/components/ui/ChartLine";
import { ChartCard } from "@/components/charts/ChartCard";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-navy pb-28 pt-44 text-ivory">
        <Image src={p.cover} alt="" fill priority placeholder="blur" sizes="100vw" className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/85 via-navy/70 to-navy/95" />
        <ChartLine className="absolute inset-x-0 bottom-0 -z-10 h-[16%] w-full opacity-80 md:h-[36%]" delay={0.8} />
        <Container className="text-center">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center justify-center gap-2 text-sm text-navy-200">
              <Link href="/" className="hover-swap rounded-full px-2 py-0.5 hover:bg-amber hover:text-navy">
                Home
              </Link>
              <span className="text-amber">/</span>
              <Link href="/projects" className="hover-swap rounded-full px-2 py-0.5 hover:bg-amber hover:text-navy">
                Projects
              </Link>
              <span className="text-amber">/</span>
              <span aria-current="page" className="text-ivory">
                Case study
              </span>
            </nav>
            <StatusPill dark status={p.tone === "emerald" ? "green" : p.tone === "amber" ? "amber" : "red"}>
              Case study
            </StatusPill>
          </Reveal>
          <SplitWords as="h1" immediate delay={0.2} dark text={p.title} className="mx-auto mt-7 max-w-4xl font-display text-display-xl font-semibold" />
          <Reveal delay={0.5}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-navy-200 md:text-xl">{p.summary}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {p.tools.map((t) => (
                <ToolTag key={t} name={t} />
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* At a glance */}
      <section className="relative z-10 -mt-14">
        <Container>
          <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {p.stats.map((s) => (
              <StaggerItem key={s.label}>
                <div className="hover-swap flex h-full flex-col rounded-2xl bg-white p-5 shadow-lift ring-1 ring-navy/5 hover:bg-navy hover:text-ivory md:p-6">
                  <span className="tabular font-display text-3xl font-semibold md:text-4xl">{s.value}</span>
                  <span className="mt-1 text-sm font-semibold text-ink-muted">{s.label}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Question + dashboard */}
      <Section tone="ivory" watermark="mark">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <Reveal>
              <StatusPill status="red">The question</StatusPill>
              <p className="mt-6 font-display text-3xl font-semibold leading-snug text-navy md:text-4xl">
                <span className="mr-1 text-signal">“</span>
                {p.question}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ReportFrame src={p.dashboard} alt={p.dashboardAlt} title={p.dashboardTitle} tilt />
              <p className="mt-4 text-center text-sm text-ink-muted">The original dashboard. Click to view it full size.</p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Approach + findings */}
      <Section tone="navy" curve watermark="line">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <StatusPill dark status="amber">
                What I did
              </StatusPill>
              <Stagger className="mt-8 space-y-3">
                {p.approach.map((a) => (
                  <StaggerItem key={a}>
                    <div className="hover-swap flex gap-4 rounded-2xl bg-ivory/[0.05] p-5 ring-1 ring-ivory/10 hover:bg-ivory hover:text-navy">
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-amber" />
                      <p className="leading-relaxed">{a}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <div>
              <StatusPill dark status="green">
                What the data shows
              </StatusPill>
              <Stagger className="mt-8 space-y-3">
                {p.findings.map((f) => (
                  <StaggerItem key={f}>
                    <div className="hover-swap flex gap-4 rounded-2xl bg-emerald-800 p-5 ring-1 ring-emerald-300/20 hover:bg-amber hover:text-navy">
                      <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <p className="leading-relaxed">{f}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </Container>
      </Section>

      {/* Redrawn charts */}
      <Section tone="peach" curve watermark="donut">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <StatusPill status="amber">A closer look</StatusPill>
            <SplitWords text="Key figures, *redrawn*" className="mt-6 font-display text-display-lg font-semibold text-navy" />
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg text-ink-soft">Redrawn from my Power BI dashboard, using the figures exactly as they appear in the report. Hover a chart to explore.</p>
            </Reveal>
          </div>
          <Stagger className={cn("mt-14 grid gap-6", p.charts.length === 1 ? "mx-auto max-w-3xl" : p.charts.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3")}>
            {p.charts.map((c) => (
              <StaggerItem key={c.title} className="h-full">
                <ChartCard spec={c} />
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Prev / next */}
      <Section tone="ivory" curve pad="tight">
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { p: prev, label: "Previous case study", dir: "prev" },
              { p: next, label: "Next case study", dir: "next" },
            ].map(({ p: x, label, dir }) => (
              <Link
                key={dir}
                href={`/projects/${x.slug}`}
                className={cn(
                  "group hover-swap flex items-center justify-between gap-6 rounded-[1.75rem] bg-white p-6 shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory md:p-8",
                  dir === "prev" && "md:flex-row-reverse md:text-right",
                )}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-signal transition-colors duration-500 group-hover:text-amber">{label}</p>
                  <p className="mt-2 font-display text-2xl font-semibold">{x.title}</p>
                </div>
                <span className={cn("hover-swap grid h-12 w-12 shrink-0 place-items-center rounded-full bg-navy text-ivory group-hover:bg-amber group-hover:text-navy", dir === "prev" && "rotate-180")}>
                  <ButtonIcon icon="arrow" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
