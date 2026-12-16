"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site, ticker } from "@/content/site";
import { cn } from "@/lib/utils";
import { LogoLockup } from "@/components/ui/Logo";
import { ButtonIcon } from "@/components/ui/Button";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));

/** "Report tabs" navbar: a credentials ticker on top, page links styled like report page tabs. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const dark = scrolled;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Credentials ticker, tucks away on scroll */}
        <div
          className={cn(
            "overflow-hidden bg-navy-900 text-ivory transition-[max-height,opacity] duration-500 ease-report",
            scrolled ? "max-h-0 opacity-0" : "max-h-8 opacity-100",
          )}
          aria-hidden
        >
          <div className="flex h-8 w-max animate-ticker items-center">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {ticker.map((t, i) => (
                  <span key={t + k} className="flex items-center px-5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ivory/80">
                    <span className={cn("mr-5 h-1.5 w-1.5 rounded-full", ["bg-signal", "bg-amber", "bg-emerald-300"][i % 3])} />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Main bar */}
        <div
          className={cn(
            "relative border-b-[3px] transition-[background-color,border-color,box-shadow] duration-500 ease-report",
            dark ? "border-amber/70 bg-navy/95 shadow-lift backdrop-blur-md" : "border-signal bg-ivory/[0.97] backdrop-blur-md",
          )}
        >
          <div className={cn("mx-auto flex max-w-[1280px] items-end justify-between gap-4 px-5 transition-[height] duration-500 ease-report md:px-8 lg:px-12", dark ? "h-16" : "h-[76px]")}>
            <Link href="/" className="mb-[11px] shrink-0 rounded-lg" aria-label={`${site.name}, home`}>
              <LogoLockup dark={dark} compact />
            </Link>

            <nav aria-label="Main" className="hidden h-full items-end lg:flex">
              <ul className="flex items-end gap-1">
                {nav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "hover-swap relative flex h-11 items-center rounded-t-xl px-4 text-[0.9rem] font-semibold",
                          active
                            ? "bg-signal text-ivory"
                            : dark
                              ? "text-ivory/85 hover:bg-amber hover:text-navy"
                              : "text-navy hover:bg-navy hover:text-ivory",
                        )}
                      >
                        {item.label}
                        {active && (
                          <motion.span
                            className="absolute inset-x-2 bottom-1 h-[3px] origin-left rounded-full bg-amber"
                            style={{ scaleX: progress }}
                            aria-hidden
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mb-[11px] flex items-center gap-2">
              <Link
                href="/contact"
                className={cn(
                  "group hover-swap hidden items-center gap-2.5 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-bold md:inline-flex",
                  isActive(pathname, "/contact") ? "bg-amber text-navy" : "bg-signal text-ivory hover:bg-amber hover:text-navy",
                )}
              >
                Let&apos;s talk
                <span className="hover-swap grid h-8 w-8 place-items-center rounded-full bg-ivory text-signal group-hover:bg-navy group-hover:text-amber">
                  <ButtonIcon icon="arrow" />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className={cn(
                  "hover-swap flex items-center gap-2.5 rounded-full py-2 pl-4 pr-3 text-sm font-bold lg:hidden",
                  dark ? "bg-ivory text-navy hover:bg-amber" : "bg-navy text-ivory hover:bg-signal",
                )}
              >
                {open ? "Close" : "Menu"}
                <MenuIcon open={open} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-navy-900/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              className="fixed inset-x-0 bottom-0 z-[70] max-h-[88vh] overflow-y-auto rounded-t-[2rem] bg-navy px-5 pb-8 pt-3 text-ivory lg:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-ivory/25" />
              <p className="mb-3 px-2 text-[0.7rem] font-bold uppercase tracking-[0.22em] text-amber">Pages</p>
              <ul className="space-y-1.5">
                {[...nav, { label: "Contact", href: "/contact" }].map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li key={item.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05, duration: 0.5 }}>
                      <Link
                        href={item.href}
                        className={cn(
                          "hover-swap flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-[1.65rem] font-semibold",
                          active ? "bg-signal text-ivory" : "bg-ivory/[0.04] text-ivory hover:bg-amber hover:text-navy",
                        )}
                      >
                        {item.label}
                        <span className="text-base">{active ? "●" : "→"}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-6 rounded-2xl bg-ivory/[0.06] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-200">Email</p>
                <a href={`mailto:${site.email}`} className="hover-swap mt-1 inline-block rounded-lg text-lg font-semibold text-ivory hover:bg-amber hover:text-navy">
                  {site.email}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/** Three bars of a tiny bar chart that fold into a close icon. */
function MenuIcon({ open }: { open: boolean }) {
  const bar = "absolute bottom-0 w-[3.5px] rounded-full bg-current transition-all duration-300 ease-report";
  return (
    <span className="relative block h-4 w-4" aria-hidden>
      <span className={cn(bar, open ? "left-[6.25px] h-4 -translate-y-0 rotate-45" : "left-0 h-2")} />
      <span className={cn(bar, open ? "left-[6.25px] h-4 -rotate-45" : "left-[6.25px] h-4")} />
      <span className={cn(bar, open ? "left-[6.25px] h-0 opacity-0" : "left-[12.5px] h-3")} />
    </span>
  );
}
