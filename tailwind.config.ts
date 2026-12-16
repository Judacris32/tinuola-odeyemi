import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  safelist: [
    { pattern: /^(bg|text|border|fill|stroke)-(navy|ivory|peach|signal|amber|emerald|sand)(-(50|100|200|300|400|500|600|700|800|900))?$/ },
  ],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B1D3A", 600: "#13284D", 700: "#0E2244", 800: "#081630", 900: "#050F22", 300: "#8A99B4", 200: "#C9D2E3" },
        ivory: { DEFAULT: "#FBF6EE", 200: "#F3EADB" },
        peach: { DEFAULT: "#FDE8D4", 300: "#F8D2AE" },
        sand: { DEFAULT: "#EFE6D6" },
        signal: { DEFAULT: "#C8102E", 600: "#A50D26", 100: "#F9DDE1" },
        amber: { DEFAULT: "#F08A24", 300: "#F7B56E", 100: "#FDEBD6", 700: "#8A4A08" },
        emerald: { DEFAULT: "#0B6E4F", 700: "#085A40", 800: "#06422F", 100: "#D7EFE6", 300: "#7CC8AC" },
        ink: { DEFAULT: "#0B1D3A", soft: "#3A4A66", muted: "#5D6B84" },
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 6.2vw, 5.6rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 4.6vw, 4rem)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.85rem, 3.2vw, 2.75rem)", { lineHeight: "1.12", letterSpacing: "-0.01em" }],
      },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        card: "0 1px 0 rgba(11,29,58,0.04), 0 18px 40px -18px rgba(11,29,58,0.25)",
        lift: "0 30px 60px -25px rgba(11,29,58,0.45)",
        frame: "0 40px 80px -30px rgba(5,15,34,0.65)",
      },
      transitionTimingFunction: { report: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "marquee-rev": { from: { transform: "translateX(-50%)" }, to: { transform: "translateX(0)" } },
        pulseDot: { "0%,100%": { transform: "scale(1)", opacity: "1" }, "50%": { transform: "scale(1.9)", opacity: "0" } },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "marquee-rev": "marquee-rev 42s linear infinite",
        ticker: "marquee 45s linear infinite",
        "pulse-dot": "pulseDot 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
