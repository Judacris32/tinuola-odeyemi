"use client";

import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type Props = {
  src: StaticImageData;
  alt: string;
  title: string;
  tool?: string;
  tilt?: boolean;
  className?: string;
  sizes?: string;
  zoomable?: boolean;
};

/** Dashboard image shown inside a report-style frame. Tilted at rest, straightens on hover. Click to enlarge. */
export function ReportFrame({ src, alt, title, tool = "Power BI", tilt = true, className, sizes = "(min-width: 1024px) 60vw, 100vw", zoomable = true }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const frame = (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-navy-900 shadow-frame ring-1 ring-navy/20 transition-transform duration-700 ease-report",
        tilt && "[transform:perspective(1400px)_rotateX(5deg)_rotateY(-7deg)] hover:[transform:perspective(1400px)_rotateX(0deg)_rotateY(0deg)_translateY(-6px)]",
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-ivory/10 bg-navy px-4 py-2.5">
        <span className="flex items-center gap-2 truncate text-xs font-semibold text-ivory/85">
          <span className="h-2 w-2 shrink-0 rounded-full bg-amber" />
          <span className="truncate">{title}</span>
        </span>
        <span className="shrink-0 rounded-full bg-ivory/10 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-amber-300">{tool}</span>
      </div>
      <div className="relative aspect-[16/9]">
        <Image src={src} alt={alt} fill placeholder="blur" sizes={sizes} className="object-cover object-top" />
      </div>
      {zoomable && (
        <span className="hover-swap absolute bottom-3 right-3 rounded-full bg-ivory px-3 py-1.5 text-xs font-bold text-navy opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          View full size
        </span>
      )}
    </div>
  );

  return (
    <>
      {zoomable ? (
        <button type="button" onClick={() => setOpen(true)} className={cn("block w-full text-left", className)} aria-label={`Enlarge: ${title}`}>
          {frame}
        </button>
      ) : (
        <div className={className}>{frame}</div>
      )}
      {mounted &&
        createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-900/95 p-4 backdrop-blur-sm md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={src} alt={alt} placeholder="blur" sizes="(min-width: 1200px) 1152px, 100vw" loading="eager" className="h-auto w-full rounded-xl" />
              <p className="mt-3 text-center text-sm text-navy-200">{title} · Press Esc to close</p>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="hover-swap absolute -top-3 right-0 grid h-11 w-11 -translate-y-full place-items-center rounded-full bg-ivory text-navy hover:bg-signal hover:text-ivory"
                aria-label="Close"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
