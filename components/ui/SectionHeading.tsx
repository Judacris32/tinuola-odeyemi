import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { StatusPill } from "./StatusPill";

type Props = {
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
  status?: "red" | "amber" | "green";
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({ label, title, intro, dark, status = "red", align = "center", className, as = "h2" }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      <Reveal>
        <StatusPill dark={dark} status={status}>
          {label}
        </StatusPill>
      </Reveal>
      <SplitWords as={as} text={title} dark={dark} className={cn("mt-6 font-display text-display-lg font-semibold", dark ? "text-ivory" : "text-navy")} />
      {intro && (
        <Reveal delay={0.15}>
          <p className={cn("mt-6 text-lg leading-relaxed", dark ? "text-navy-200" : "text-ink-soft", align === "center" && "mx-auto max-w-2xl")}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
