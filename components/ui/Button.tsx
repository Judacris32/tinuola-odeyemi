import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "outline-dark";

// Every hover changes both the background and the text colour.
const variants: Record<Variant, { btn: string; badge: string }> = {
  primary: {
    btn: "bg-signal text-ivory hover:bg-amber hover:text-navy",
    badge: "bg-ivory text-signal group-hover:bg-navy group-hover:text-amber",
  },
  secondary: {
    btn: "bg-ivory text-navy ring-1 ring-navy/15 hover:bg-emerald hover:text-ivory hover:ring-emerald",
    badge: "bg-navy text-ivory group-hover:bg-ivory group-hover:text-emerald",
  },
  light: {
    btn: "bg-ivory text-navy hover:bg-amber hover:text-navy",
    badge: "bg-navy text-ivory group-hover:bg-signal group-hover:text-ivory",
  },
  "outline-dark": {
    btn: "bg-transparent text-ivory ring-1 ring-ivory/35 hover:bg-ivory hover:text-navy hover:ring-ivory",
    badge: "bg-ivory/15 text-ivory group-hover:bg-navy group-hover:text-ivory",
  },
};

type Props = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: "arrow" | "copy" | "mail" | "external";
  type?: "button" | "submit";
  ariaLabel?: string;
};

export function Button({ href, onClick, children, variant = "primary", className, external, icon = "arrow", type = "button", ariaLabel }: Props) {
  const v = variants[variant];
  const cls = cn(
    "group hover-swap inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[0.95rem] font-semibold",
    v.btn,
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span className={cn("hover-swap grid h-9 w-9 place-items-center rounded-full", v.badge)}>
        <ButtonIcon icon={icon} />
      </span>
    </>
  );
  if (href) {
    if (external || href.startsWith("mailto:") || href.startsWith("http"))
      return (
        <a href={href} className={cls} aria-label={ariaLabel} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {inner}
        </a>
      );
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}

export function ButtonIcon({ icon }: { icon: "arrow" | "copy" | "mail" | "external" | "check" }) {
  const common = "h-4 w-4 transition-transform duration-500 ease-report";
  if (icon === "copy")
    return (
      <svg viewBox="0 0 24 24" className={cn(common, "group-hover:scale-110")} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="9" y="9" width="11" height="11" rx="2" />
        <path d="M5 15V5a2 2 0 0 1 2-2h8" />
      </svg>
    );
  if (icon === "check")
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    );
  if (icon === "mail")
    return (
      <svg viewBox="0 0 24 24" className={cn(common, "group-hover:-rotate-12")} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={cn(common, icon === "external" ? "group-hover:rotate-0 -rotate-45" : "group-hover:-rotate-45")} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
