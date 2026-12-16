import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/** Photo-led card: image on top, title with an accent bar, short text. Equal heights in a grid. */
export function PhotoCard({ image, alt, title, text, accent = "bg-signal" }: { image: StaticImageData; alt: string; title: string; text: string; accent?: string }) {
  return (
    <article className="group hover-swap flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white text-navy shadow-card ring-1 ring-navy/5 hover:bg-navy hover:text-ivory">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={image} alt={alt} fill placeholder="blur" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-report group-hover:scale-[1.06]" />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <span className={cn("h-1 w-12 rounded-full transition-all duration-500 group-hover:w-20", accent)} />
        <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-navy-200">{text}</p>
      </div>
    </article>
  );
}
