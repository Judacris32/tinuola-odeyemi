
import { tools } from "@/content/tools";
import { cn } from "@/lib/utils";

/** One-row continuously scrolling marquee of the tools Tinuola uses, with their official logos and brand colours. */
export function ToolMarquee({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_7%,black_93%,transparent)]", className)}>
      <div className="flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <ul key={dup} aria-hidden={dup === 1} aria-label={dup === 0 ? "Tools I work with" : undefined} className="flex shrink-0 items-center gap-4 pr-4">
            {tools.map((t) => (
              <li key={t.name + dup}>
                <span
                  className="group hover-swap flex items-center gap-3 rounded-full bg-ivory py-2 pl-2 pr-6 text-navy ring-1 ring-ivory/10 hover:[background-color:var(--brand)]"
                  style={{ ["--brand" as string]: t.brand }}
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-sm">
                    <svg viewBox={t.viewBox} className="h-7 w-7" aria-hidden dangerouslySetInnerHTML={{ __html: t.svg }} />
                  </span>
                  <span className={cn("whitespace-nowrap font-display text-xl font-semibold transition-colors duration-500 md:text-2xl", t.hoverText === "text-navy" ? "group-hover:text-navy" : "group-hover:text-ivory")}>
                    {t.name}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
