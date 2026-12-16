import type { ChartSpec } from "@/content/projects";

export function fmt(v: number, spec: Pick<ChartSpec, "prefix" | "unit" | "decimals">) {
  const n = v.toLocaleString("en-GB", { minimumFractionDigits: spec.decimals ?? 0, maximumFractionDigits: spec.decimals ?? 0 });
  return `${spec.prefix ?? ""}${n}${spec.unit ?? ""}`;
}
