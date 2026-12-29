import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fixed high-contrast editorial swatches
        ivory: "#F6F1E7",
        paper: "#FAF7F1",
        cream: "#EDE6D8",
        sand: "#E3DAC8",
        charcoal: "#181816",
        "charcoal-soft": "#22211E",
        ink: "#22211D",
        muted: "#645E54",
        stone: "#B9B1A2",
        gold: "#B08D32",
        "gold-bright": "#D0AE4C",
        terracotta: "#9A4E37",
        "terracotta-bright": "#CE795E",
        olive: "#5E664B",
        // Mode-aware semantic tokens
        canvas: "rgb(var(--c-canvas) / <alpha-value>)",
        card: "rgb(var(--c-card) / <alpha-value>)",
        alt: "rgb(var(--c-alt) / <alpha-value>)",
        fg: "rgb(var(--c-fg) / <alpha-value>)",
        "fg-body": "rgb(var(--c-fg-body) / <alpha-value>)",
        "fg-muted": "rgb(var(--c-fg-muted) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        gujarati: ["var(--font-gujarati)", "Nirmala UI", "sans-serif"],
      },
      maxWidth: {
        editorial: "84rem",
        reading: "46rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
