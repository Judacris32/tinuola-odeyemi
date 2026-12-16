import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { ToolTag } from "@/components/ui/ToolTag";
import { ButtonIcon } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const bar = { signal: "bg-signal", amber: "bg-amber", emerald: "bg-emerald-300" };

/** "Case file" card: the dashboard sits in a tilted report frame that straightens on hover. */
export function ProjectCard({ project, dark = true }: { project: Project; dark?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group hover-swap flex h-full flex-col rounded-[1.75rem] p-5 ring-1 md:p-6",
        dark ? "bg-navy-600 text-ivory ring-ivory/10 hover:bg-ivory hover:text-navy" : "bg-white text-navy shadow-card ring-navy/5 hover:bg-navy hover:text-ivory",
      )}
    >
      <div className="[perspective:1400px]">
        <div className="overflow-hidden rounded-2xl bg-navy-900 shadow-frame ring-1 ring-black/20 transition-transform duration-700 ease-report [transform:rotateX(6deg)_rotateY(-6deg)_scale(0.96)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_scale(1)]">
          <div className="flex items-center justify-between border-b border-ivory/10 bg-navy px-3.5 py-2">
            <span className="flex items-center gap-2 truncate text-[0.7rem] font-semibold text-ivory/80">
              <span className={cn("h-2 w-2 rounded-full", bar[project.tone])} />
              <span className="truncate">{project.dashboardTitle}</span>
            </span>
            <span className="text-[0.6rem] font-bold uppercase tracking-wider text-amber-300">Power BI</span>
          </div>
          <div className="relative aspect-[16/9]">
            <Image src={project.dashboard} alt="" fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-1 flex-col px-1">
        <div className="flex flex-wrap gap-1.5">
          {project.tools.map((t) => (
            <ToolTag key={t} name={t} />
          ))}
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold leading-tight md:text-[1.75rem]">{project.title}</h3>
        <p className={cn("mt-3 flex-1 leading-relaxed transition-colors duration-500", dark ? "text-navy-200 group-hover:text-ink-soft" : "text-ink-soft group-hover:text-navy-200")}>
          {project.summary}
        </p>
        <span className="mt-6 inline-flex items-center gap-3 text-sm font-bold">
          Read the case study
          <span
            className={cn(
              "hover-swap grid h-9 w-9 place-items-center rounded-full",
              dark ? "bg-ivory text-navy group-hover:bg-signal group-hover:text-ivory" : "bg-navy text-ivory group-hover:bg-amber group-hover:text-navy",
            )}
          >
            <ButtonIcon icon="arrow" />
          </span>
        </span>
      </div>
    </Link>
  );
}
