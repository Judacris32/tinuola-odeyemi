import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LogoLockup, LogoMark } from "@/components/ui/Logo";
import { nav, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden bg-navy-900 pt-20 text-ivory">
      <LogoMark tone="mono" className="pointer-events-none absolute -right-28 -top-24 -z-10 h-[460px] w-[460px] text-ivory opacity-[0.04]" />
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <LogoLockup dark />
            <p className="mt-6 max-w-sm leading-relaxed text-navy-200">{site.shortBio}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-swap rounded-full bg-ivory/[0.07] px-4 py-2 text-sm font-semibold text-ivory hover:bg-amber hover:text-navy"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber">Pages</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-1">
              {[...nav, { label: "Contact", href: "/contact" }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover-swap -ml-3 inline-block rounded-full px-3 py-1.5 text-navy-200 hover:bg-amber hover:text-navy">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber">Say hello</p>
            <a
              href={`mailto:${site.email}`}
              className="hover-swap -ml-2 mt-5 inline-block rounded-xl px-2 py-1 font-display text-xl font-semibold text-ivory [overflow-wrap:anywhere] hover:bg-amber hover:text-navy lg:text-[1.45rem]"
            >
              {site.email}
            </a>
            <p className="mt-4 text-sm leading-relaxed text-navy-200">{site.timezoneNote}</p>
          </div>
        </div>
      </Container>

      <div aria-hidden className="pointer-events-none mt-6 select-none overflow-hidden text-center">
        <span className="block translate-y-[18%] whitespace-nowrap font-display text-[24vw] font-semibold italic leading-none text-ivory/[0.05]">Tinuola</span>
      </div>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-sm text-navy-300 md:flex-row">
          <p>
            © {year} {site.fullName}. All rights reserved.
          </p>
          <p>
            Site by{" "}
            <a href={site.credit.href} target="_blank" rel="noopener noreferrer" className="hover-swap rounded-full px-2 py-0.5 text-ivory hover:bg-amber hover:text-navy">
              {site.credit.label}
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
