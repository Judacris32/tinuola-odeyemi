"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ButtonIcon } from "./Button";
import { site } from "@/content/site";

type Props = { variant?: "light" | "dark"; className?: string; label?: string };

export function CopyEmail({ variant = "light", className, label = "Copy email" }: Props) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = site.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={cn(
        "group hover-swap inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[0.95rem] font-semibold",
        variant === "dark"
          ? "bg-transparent text-ivory ring-1 ring-ivory/35 hover:bg-ivory hover:text-navy"
          : "bg-ivory text-navy ring-1 ring-navy/15 hover:bg-emerald hover:text-ivory hover:ring-emerald",
        className,
      )}
    >
      <span>{copied ? "Email copied" : label}</span>
      <span
        className={cn(
          "hover-swap grid h-9 w-9 place-items-center rounded-full",
          variant === "dark" ? "bg-ivory/15 group-hover:bg-navy group-hover:text-ivory" : "bg-navy text-ivory group-hover:bg-ivory group-hover:text-emerald",
        )}
      >
        <ButtonIcon icon={copied ? "check" : "copy"} />
      </span>
    </button>
  );
}
