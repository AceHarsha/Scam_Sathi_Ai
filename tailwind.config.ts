import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080D18",
        surface: "#111B2D",
        "surface-elevated": "#18263E",
        "surface-border": "#1E2E4A",
        accent: {
          blue: "#3B82F6",
          cyan: "#22D3EE",
        },
        concern: {
          high: "#EF4444",
          review: "#F59E0B",
          insufficient: "#64748B",
          safe: "#16A34A",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Noto Sans Devanagari",
          "sans-serif",
        ],
      },
      boxShadow: {
        glow: "0 0 25px -5px rgba(59, 130, 246, 0.25)",
        "glow-cyan": "0 0 25px -5px rgba(34, 211, 238, 0.25)",
        "glow-danger": "0 0 25px -5px rgba(239, 68, 68, 0.25)",
      },
    },
  },
  plugins: [],
} satisfies Config;
