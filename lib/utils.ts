export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Splits "Turning raw data into *decisions*" into plain and accent parts. */
export function splitAccent(text: string) {
  return text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part) =>
    part.startsWith("*") && part.endsWith("*")
      ? { text: part.slice(1, -1), accent: true }
      : { text: part, accent: false },
  );
}

export const toneBg = {
  ivory: "bg-ivory text-ink",
  peach: "bg-peach text-ink",
  sand: "bg-sand text-ink",
  white: "bg-white text-ink",
  navy: "bg-navy text-ivory",
  emerald: "bg-emerald-800 text-ivory",
} as const;

export const toneHex = {
  ivory: "#FBF6EE",
  peach: "#FDE8D4",
  sand: "#EFE6D6",
  white: "#FFFFFF",
  navy: "#0B1D3A",
  emerald: "#06422F",
} as const;

export type Tone = keyof typeof toneBg;
export const isDark = (t: Tone) => t === "navy" || t === "emerald";
