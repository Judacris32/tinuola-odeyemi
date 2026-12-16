import type { ChartSpec } from "@/content/projects";
import { DonutChart } from "./DonutChart";
import { BarChart } from "./BarChart";

export function ChartCard({ spec }: { spec: ChartSpec }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-card ring-1 ring-navy/5 md:p-8">
      <figcaption className="mb-6 flex items-start justify-between gap-4">
        <span className="font-display text-xl font-semibold text-navy md:text-2xl">{spec.title}</span>
        <span className="mt-1 shrink-0 rounded-full bg-peach px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-signal-600">Redrawn</span>
      </figcaption>
      <div className="flex-1">{spec.type === "donut" ? <DonutChart spec={spec} /> : <BarChart spec={spec} />}</div>
    </figure>
  );
}
