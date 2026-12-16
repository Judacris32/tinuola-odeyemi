import { cn } from "@/lib/utils";

// Each tool gets a status colour; hover fills the tag and flips the text colour.
const map: Record<string, string> = {
  "Power BI": "bg-amber-100 text-amber-700 hover:bg-amber hover:text-navy",
  Excel: "bg-emerald-100 text-emerald-700 hover:bg-emerald hover:text-ivory",
  SQL: "bg-signal-100 text-signal-600 hover:bg-signal hover:text-ivory",
  Tableau: "bg-navy-200/60 text-navy hover:bg-navy hover:text-ivory",
};

export function ToolTag({ name, dark, className }: { name: string; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "hover-swap inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wide",
        dark ? "bg-ivory/10 text-ivory hover:bg-amber hover:text-navy" : map[name] ?? "bg-sand text-navy hover:bg-navy hover:text-ivory",
        className,
      )}
    >
      {name}
    </span>
  );
}
