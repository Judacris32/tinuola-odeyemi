import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ToolTag } from "@/components/ui/ToolTag";
import { CareerChart } from "@/components/home/CareerChart";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "About",
  description: "How Tinuola Odeyemi went from business operations to leading a data analytics team, and how she works.",
  alternates: { canonical: "/about" },
};

const facts = [
  { label: "Based in", value: "Abuja, Nigeria" },
  { label: "Current role", value: "Team Lead, Data Analytics" },
  { label: "Working with data since", value: "2024" },
  { label: "Degree", value: "B.Sc. Business Administration" },
];

const steps = [
  {
    title: "Understand the question",
    text: "I start with the people who will use the report. What decision are they trying to make, and what would change their mind?",
    icon: "M4 12h4l3-7 4 14 3-7h2",
  },
  {
    title: "Clean and check the data",
    text: "Missing values, duplicates, odd formats, totals that don't reconcile. I deal with them before anything goes on a chart.",
    icon: "M5 12.5l4.5 4.5L19 7.5",
  },
  {
    title: "Build the view",
    text: "Dashboards in Power BI, analysis in Excel and SQL. Every visual has to earn its place on the page.",
    icon: "M5 19V11M10 19V7M15 19v-5M20 19V4",
  },
  {
    title: "Explain what it means",
    text: "A good report ends in a conversation. I walk managers through what the numbers say and what they don't.",
    icon: "M4 6h16v10H8l-4 4V6z",
  },
];

const tools = [
  { name: "Power BI", text: "Interactive dashboards, KPI reports and slicers that let managers explore on their own." },
  { name: "Excel", text: "Cleaning and shaping data, pivot analysis and the operational reports I've built for years." },
  { name: "SQL", text: "Querying, joining and extracting structured data before it reaches a report." },
  { name: "Tableau", text: "Visual analysis and telling the story behind a dataset." },
  { name: "Google Sheets", text: "Shared trackers and quick collaborative analysis with colleagues." },
];

const learning = [
  { title: "B.Sc. Business Administration", org: "University of Ilorin", year: "2008" },
  { title: "Data Analytics and Business Intelligence training", org: "GMT Software", year: "2024" },
  { title: "Google Analytics Certificate", org: "Google", year: "2026" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={images.heroAbout}
        imageAlt="An open notebook with hand-drawn charts, reading glasses and a red mug in warm morning light"
        label="About me"
        title="The story behind the *numbers*"
        intro="Keeping a business organised taught me that a report is only useful if people can trust it. That is still how I work."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        status="green"
      />

      <Section tone="ivory" watermark="mark">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-36 lg:max-w-none">
              <ImageReveal src={images.portraitRed} alt="Tinuola Odeyemi in a red suit" className="aspect-[3/4] rounded-[2rem]" imgClassName="object-top" />
              <div className="absolute -left-3 top-8 rounded-full bg-signal px-4 py-2 text-sm font-bold text-ivory shadow-lift md:-left-6">Hi, I&apos;m Tinuola</div>
            </div>
            <div>
              <SectionHeading align="left" label="My story" status="red" title="From running operations to *reading* them" />
              <Reveal delay={0.1}>
                <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft">
                  <p>
                    I studied Business Administration at the University of Ilorin, and then joined Deycom Limited, where I handled
                    administration and operations: records and databases, procurement and purchase orders, invoices, and the Excel reports and summaries
                    management used to run the business.
                  </p>
                  <p>
                    Somewhere in all those spreadsheets I realised the part I enjoyed most was the data itself: checking it, finding where it didn&apos;t add up,
                    and turning it into something people could act on. So I trained in data analytics and business intelligence and made the move.
                  </p>
                  <p>
                    In July 2024 I joined Waterfield Exploration as a Data Analyst, building Power BI dashboards, writing SQL and preparing KPI reports for
                    management. In January 2026 I was promoted to Team Lead, Data Analytics. Today I coordinate the team&apos;s projects, review reports and
                    dashboards before they go out, and help newer analysts grow.
                  </p>
                  <p>
                    My background in operations is my advantage. I know what it is like to depend on a report, so I build the kind I would want to rely on.
                  </p>
                </div>
              </Reveal>
              <Stagger className="mt-10 grid grid-cols-2 gap-3">
                {facts.map((f) => (
                  <StaggerItem key={f.label}>
                    <div className="hover-swap h-full rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory">
                      <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-signal">{f.label}</p>
                      <p className="mt-2 font-display text-lg font-semibold">{f.value}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="peach" curve watermark="line">
        <Container>
          <SectionHeading label="How I work" status="amber" title="Four steps from question to *answer*" intro="The same approach whether it is a sales report, an HR dashboard or a one-off analysis." />
          <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <StaggerItem key={s.title}>
                <div className="group hover-swap flex h-full flex-col rounded-[1.75rem] bg-white p-7 shadow-card ring-1 ring-navy/5 hover:bg-signal hover:text-ivory">
                  <span className="hover-swap grid h-14 w-14 place-items-center rounded-2xl bg-navy text-amber group-hover:bg-ivory group-hover:text-signal">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d={s.icon} />
                    </svg>
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold leading-tight">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-ivory/90">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section tone="emerald" curve>
        <Container>
          <SectionHeading dark label="My journey" status="amber" title="Every step on the *line*" intro="From my first degree to leading a data analytics team." />
          <div className="mt-16">
            <CareerChart />
          </div>
        </Container>
      </Section>

      <Section tone="ivory" curve watermark="bars">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading align="left" label="Toolkit" status="green" title="The tools I *reach* for" />
              <Stagger className="mt-10 space-y-3">
                {tools.map((t) => (
                  <StaggerItem key={t.name}>
                    <div className="group hover-swap flex items-start gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory">
                      <ToolTag name={t.name} className="mt-0.5 shrink-0" />
                      <p className="leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-navy-200">{t.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <div>
              <SectionHeading align="left" label="Learning" status="amber" title="Education and *training*" />
              <Stagger className="mt-10 space-y-3">
                {learning.map((l) => (
                  <StaggerItem key={l.title}>
                    <div className="hover-swap flex items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy/5 hover:bg-amber hover:text-navy">
                      <div>
                        <p className="font-display text-xl font-semibold">{l.title}</p>
                        <p className="mt-1 text-sm font-semibold text-ink-muted">{l.org}</p>
                      </div>
                      <span className="tabular rounded-full bg-navy px-3 py-1 text-sm font-bold text-ivory">{l.year}</span>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
              <Reveal className="mt-10 rounded-[1.75rem] bg-navy p-8 text-ivory">
                <p className="font-display text-2xl font-semibold">Beyond my own dashboards</p>
                <p className="mt-3 leading-relaxed text-navy-200">I teach SQL, Power BI, Excel and data cleaning at GMT Software, and mentor analysts who are just starting out.</p>
                <div className="mt-6">
                  <Button href="/teaching" variant="light">
                    About my teaching
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
