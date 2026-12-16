import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home/HomeHero";
import { PhotoCard } from "@/components/home/PhotoCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, ButtonIcon } from "@/components/ui/Button";
import { ToolMarquee } from "@/components/ui/ToolMarquee";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { images } from "@/content/images";
import { projects } from "@/content/projects";
import { awards } from "@/content/recognition";
import { article } from "@/content/checklist";

const featured = projects.filter((p) => ["real-estate-analysis", "hr-attrition-analysis"].includes(p.slug));

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Tools marquee */}
      <section className="bg-navy pb-16 pt-8 md:pb-20 md:pt-10" aria-label="Tools I work with">
        <ToolMarquee />
      </section>

      {/* Intro */}
      <Section tone="ivory" curve watermark="mark">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <ImageReveal src={images.portraitGreen} alt="Tinuola Odeyemi in a green dress, seated and smiling" className="aspect-[4/5] rounded-[2rem]" imgClassName="object-top" />
              <Reveal delay={0.3} className="absolute -bottom-6 -right-2 rounded-2xl bg-navy px-5 py-4 text-ivory shadow-lift md:-right-8">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-amber">Now</p>
                <p className="mt-1 font-display text-lg font-semibold">Team Lead, Data Analytics</p>
                <p className="text-sm text-navy-200">Waterfield Exploration</p>
              </Reveal>
            </div>
            <div>
              <SectionHeading align="left" label="Hello there" status="green" title="The analyst who *checks* the numbers first" />
              <Reveal delay={0.15}>
                <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink-soft">
                  <p>
                    Before data analytics, I worked in administration and operations, keeping records straight, building Excel reports and making sure the figures
                    management relied on were right. That habit came with me into data analytics.
                  </p>
                  <p>
                    I joined Waterfield Exploration as a Data Analyst in July 2024. By January 2026 I was leading the data analytics team, reviewing the reports and
                    dashboards we publish and making sure the data behind them holds up.
                  </p>
                </div>
                <div className="mt-9">
                  <Button href="/about" variant="secondary">
                    More about me
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* What I do */}
      <Section tone="peach" curve watermark="donut">
        <Container>
          <SectionHeading
            label="What I do"
            status="amber"
            title="Clear reports, *clean* data, honest insight"
            intro="Three things I bring to every team I work with, whether the question is about sales, people, property or budgets."
          />
          <Stagger className="mt-16 grid gap-6 md:grid-cols-3">
            <StaggerItem>
              <PhotoCard
                image={images.cardDashboards}
                alt="A laptop and monitor showing colourful dashboards on a desk at dusk"
                title="Dashboards and reporting"
                text="Interactive Power BI dashboards and KPI reports that show managers what is happening at a glance, and what needs their attention."
              />
            </StaggerItem>
            <StaggerItem>
              <PhotoCard
                image={images.cardValidation}
                alt="A hand ticking rows on a printed spreadsheet beside a magnifying glass and highlighter"
                title="Data quality and validation"
                text="Cleaning, reconciling and checking data from several sources before anything is published. Accuracy comes before polish."
                accent="bg-amber"
              />
            </StaggerItem>
            <StaggerItem>
              <PhotoCard
                image={images.cardInsight}
                alt="A presenter pointing at a rising chart on a tablet during a meeting"
                title="Analysis and insight"
                text="Finding the trends behind the numbers and explaining them in plain language to technical and non-technical people alike."
                accent="bg-emerald"
              />
            </StaggerItem>
          </Stagger>
        </Container>
      </Section>

      {/* Selected work: two featured case studies, the rest live on /projects */}
      <Section tone="navy" curve watermark="line">
        <Container>
          <SectionHeading
            dark
            label="Selected work"
            status="red"
            title="Dashboards built to answer *real* questions"
            intro="Two of my case studies. Each one walks through the question, the build and what the data shows."
          />
          <Stagger className="mt-16 grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <StaggerItem key={p.slug}>
                <ProjectCard project={p} />
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-14 text-center">
            <Button href="/projects" variant="light">
              See all {projects.length} projects
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Recognition: compact, the full story lives on /recognition */}
      <Section tone="peach" curve watermark="bars">
        <Container>
          <SectionHeading label="Recognition" status="amber" title="Recognised for work that *holds up*" />
          <Stagger className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            {awards.map((a) => (
              <StaggerItem key={a.id} className="h-full">
                <Link
                  href="/recognition"
                  className="group hover-swap flex h-full items-stretch overflow-hidden rounded-[1.75rem] bg-white text-navy shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory"
                >
                  <div className="relative w-32 shrink-0 overflow-hidden bg-sand sm:w-40">
                    <Image src={a.image} alt={a.imageAlt} fill placeholder="blur" sizes="160px" className="object-cover object-[50%_45%] transition-transform duration-[1.2s] ease-report group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-6">
                    <span className="w-fit rounded-full bg-navy px-3 py-1 text-xs font-bold text-amber transition-colors duration-500 group-hover:bg-amber group-hover:text-navy">{a.year}</span>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug">{a.title}</h3>
                    <p className="mt-1.5 text-sm font-semibold text-signal transition-colors duration-500 group-hover:text-amber">{a.body}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-12 text-center">
            <Button href="/recognition" variant="secondary">
              Awards and press
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Keep exploring: signposts to Insights and Teaching */}
      <Section tone="ivory" curve>
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full">
              <Link
                href="/insights"
                className="group hover-swap relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-[2rem] bg-navy p-8 text-ivory md:p-10"
              >
                <Image src={images.heroInsights} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="-z-0 object-cover opacity-50 transition-transform duration-[1.2s] ease-report group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 transition-colors duration-500 group-hover:from-signal-600 group-hover:via-signal-600/70" />
                <div className="relative">
                  <span className="rounded-full bg-amber px-3 py-1 text-xs font-bold text-navy">Insights · {article.outlet}</span>
                  <h3 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-4xl">A data validation checklist every analyst can use</h3>
                  <p className="mt-3 max-w-md text-navy-200 transition-colors duration-500 group-hover:text-ivory">My published take on why accuracy should be built into every report, not checked at the end.</p>
                  <span className="mt-6 inline-flex items-center gap-3 font-bold">
                    Read my insights
                    <span className="hover-swap grid h-9 w-9 place-items-center rounded-full bg-ivory text-navy group-hover:bg-navy group-hover:text-ivory">
                      <ButtonIcon icon="arrow" />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal className="h-full" delay={0.1}>
              <Link
                href="/teaching"
                className="group hover-swap relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-[2rem] bg-navy p-8 text-ivory md:p-10"
              >
                <Image src={images.heroTeaching} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-50 transition-transform duration-[1.2s] ease-report group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10 transition-colors duration-500 group-hover:from-emerald-800 group-hover:via-emerald-800/70" />
                <div className="relative">
                  <span className="rounded-full bg-ivory px-3 py-1 text-xs font-bold text-navy">Teaching · GMT Software</span>
                  <h3 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-4xl">I also teach this</h3>
                  <p className="mt-3 max-w-md text-navy-200 transition-colors duration-500 group-hover:text-ivory">
                    Since March 2025 I&apos;ve been helping new analysts learn SQL, Power BI, Excel and data cleaning through hands-on projects.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-3 font-bold">
                    How I teach
                    <span className="hover-swap grid h-9 w-9 place-items-center rounded-full bg-ivory text-navy group-hover:bg-amber group-hover:text-navy">
                      <ButtonIcon icon="arrow" />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
