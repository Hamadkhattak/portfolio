import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terminal: {
          bg: "#0a0a0b",
          surface: "#111114",
          elevated: "#18181d",
          border: "#2a2a32",
          accent: "#00e5a0",
          amber: "#f5c518",
          danger: "#ff5f56",
        },
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        display: ["var(--font-display)", "var(--font-mono)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
