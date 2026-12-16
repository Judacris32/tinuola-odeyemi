import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Teaching",
  description: "Tinuola Odeyemi teaches SQL, Power BI, Excel, business intelligence and data cleaning as a Data Analytics Instructor and Mentor at GMT Software.",
  alternates: { canonical: "/teaching" },
};

const subjects = [
  { name: "SQL", text: "Querying, filtering and joining tables so learners can pull exactly the data they need.", tone: "bg-signal" },
  { name: "Power BI", text: "From importing data to building interactive dashboards with slicers and KPI cards.", tone: "bg-amber" },
  { name: "Excel", text: "Formulas, pivot tables and the everyday analysis most teams still run on.", tone: "bg-emerald" },
  { name: "Business intelligence", text: "How reporting supports real decisions, and how to design for the people reading it.", tone: "bg-navy" },
  { name: "Data cleaning", text: "Finding and fixing blanks, duplicates and messy formats before any analysis starts.", tone: "bg-signal" },
];

const how = [
  { title: "Practical first", text: "Learners work on real datasets and complete hands-on projects, not just slides." },
  { title: "Every level welcome", text: "I explain technical ideas in plain language for complete beginners and confident users alike." },
  { title: "Materials that stick", text: "I prepare learning materials and exercises that learners can keep going back to." },
  { title: "Beyond the tools", text: "I mentor learners on presenting their analysis, because a finding only matters once it is understood." },
];

export default function TeachingPage() {
  return (
    <>
      <PageHero
        image={images.heroTeaching}
        imageAlt="A training room with laptops on desks facing a large screen showing a colourful bar chart"
        label="Teaching and mentoring"
        title="Helping new analysts find their *feet*"
        intro="Since March 2025 I've been a Data Analytics Instructor and Mentor at GMT Software, teaching the tools and habits I use every day."
        crumbs={[{ label: "Home", href: "/" }, { label: "Teaching" }]}
        status="green"
      />

      <Section tone="ivory" watermark="bars">
        <Container>
          <SectionHeading label="What I teach" status="amber" title="The *core* toolkit" intro="Five subjects that take someone from spreadsheets to dashboards." />
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {subjects.map((s) => (
              <StaggerItem key={s.name} className="h-full">
                <div className="group hover-swap flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory">
                  <span className={`h-1.5 w-10 rounded-full ${s.tone} transition-all duration-500 group-hover:w-16 group-hover:bg-amber`} />
                  <h3 className="mt-5 font-display text-2xl font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-navy-200">{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section tone="navy" curve watermark="line">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading dark align="left" label="How I teach" status="red" title="Learning by *doing*" />
              <Stagger className="mt-10 grid gap-3 sm:grid-cols-2">
                {how.map((h) => (
                  <StaggerItem key={h.title} className="h-full">
                    <div className="hover-swap h-full rounded-2xl bg-navy-600 p-6 ring-1 ring-ivory/10 hover:bg-ivory hover:text-navy">
                      <h3 className="font-display text-xl font-semibold">{h.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed opacity-80">{h.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <ImageReveal src={images.cardInsight} alt="A presenter pointing at a rising chart on a tablet during a small meeting" className="aspect-[4/5] rounded-[2rem] lg:aspect-[4/5]" />
          </div>
        </Container>
      </Section>

      <Section tone="peach" curve>
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading label="Training for your team" status="amber" title="Want your team to get more from their *data*?" intro="I'm open to running workshops and mentoring sessions on Power BI, Excel, SQL and building reliable reports." />
            <div className="mt-9 flex justify-center">
              <Button href="/contact">Ask about training</Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
