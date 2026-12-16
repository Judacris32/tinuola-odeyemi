import { cn } from "@/lib/utils";

type Status = "red" | "amber" | "green";
const dots: Record<Status, string> = { red: "bg-signal", amber: "bg-amber", green: "bg-emerald-300" };

/** Small label with a live status dot, used above section headings. */
export function StatusPill({ children, status = "red", dark = false, className }: { children: React.ReactNode; status?: Status; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.18em]",
        dark ? "border-ivory/20 bg-ivory/[0.06] text-ivory/90" : "border-navy/10 bg-white/70 text-navy",
        className,
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className={cn("absolute inline-flex h-full w-full rounded-full animate-pulse-dot", dots[status])} />
        <span className={cn("relative inline-flex h-2 w-2 rounded-full", dots[status])} />
      </span>
      {children}
    </span>
  );
}
