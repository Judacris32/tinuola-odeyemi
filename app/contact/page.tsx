import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button, ButtonIcon } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { images } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Tinuola Odeyemi about data analytics roles, dashboard and reporting projects, or training.",
  alternates: { canonical: "/contact" },
};

const reasons = [
  { title: "Analytics and BI roles", text: "Data analyst, BI analyst or analytics lead positions, remote or on-site." },
  { title: "Dashboards and reporting", text: "Power BI dashboards and KPI reports your managers will actually use." },
  { title: "Data clean-ups", text: "Messy spreadsheets and databases that need checking before anyone reports on them." },
  { title: "Training and mentoring", text: "Workshops on SQL, Power BI, Excel and data validation for your team." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={images.heroContact}
        imageAlt="A desk at dusk with a headset, notebook, phone and a glowing block showing email, phone and chat icons"
        label="Contact"
        title="Let's make your data *work*"
        intro="The quickest way to reach me is by email. I read every message and reply as soon as I can."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        status="green"
      />

      <Section tone="ivory" watermark="mark">
        <Container>
          <Reveal className="mx-auto max-w-4xl rounded-[2rem] bg-white p-8 text-center shadow-lift ring-1 ring-navy/5 md:p-14">
            <StatusPill status="green">Open to new opportunities</StatusPill>
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-ink-muted">Email me at</p>
            <a
              href={`mailto:${site.email}`}
              className="hover-swap mt-3 inline-block rounded-2xl px-3 py-1 font-display text-[1.15rem] font-semibold text-navy [overflow-wrap:anywhere] hover:bg-navy hover:text-ivory sm:text-4xl md:text-5xl"
            >
              {site.email}
            </a>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={`mailto:${site.email}`} icon="mail">
                Send an email
              </Button>
              <CopyEmail />
            </div>
            <p className="mt-8 text-ink-soft">{site.timezoneNote}</p>
          </Reveal>

          <Stagger className="mx-auto mt-6 grid max-w-4xl gap-4 sm:grid-cols-2">
            {site.socials.map((s) => (
              <StaggerItem key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover-swap flex items-center justify-between rounded-[1.5rem] bg-navy p-6 text-ivory hover:bg-amber hover:text-navy"
                >
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.18em] opacity-70">Find me on</span>
                    <span className="mt-1 block font-display text-2xl font-semibold">{s.label}</span>
                  </span>
                  <span className="hover-swap grid h-11 w-11 place-items-center rounded-full bg-ivory text-navy group-hover:bg-navy group-hover:text-amber">
                    <ButtonIcon icon="external" />
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section tone="peach" curve watermark="donut">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <StatusPill status="amber">Good reasons to get in touch</StatusPill>
            <h2 className="mt-6 font-display text-display-lg font-semibold text-navy">
              How I can <span className="accent-marker">help</span>
            </h2>
          </div>
          <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <StaggerItem key={r.title} className="h-full">
                <div className="group hover-swap flex h-full flex-col rounded-[1.5rem] bg-white p-7 shadow-card ring-1 ring-navy/5 hover:bg-signal hover:text-ivory">
                  <span className="h-1.5 w-10 rounded-full bg-amber transition-all duration-500 group-hover:w-16 group-hover:bg-ivory" />
                  <h3 className="mt-5 font-display text-xl font-semibold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-ivory/90">{r.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>
    </>
  );
}
