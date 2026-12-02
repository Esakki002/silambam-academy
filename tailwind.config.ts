import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "var(--color-navy, #111111)",
          deep: "#080808",
          light: "#222222",
        },
        saffron: {
          DEFAULT: "var(--color-saffron, #C41218)",
          hover: "#9B0D12",
          light: "#E0242A",
          dim: "rgba(196, 18, 24, 0.14)",
        },
        steel: {
          DEFAULT: "var(--color-steel, #52525B)",
          light: "#71717A",
          muted: "#3F3F46",
          border: "rgba(82, 82, 91, 0.25)",
        },
        sand: {
          DEFAULT: "var(--color-sand, #F3F1F1)",
          light: "#F9F8F8",
          dark: "#E2DFDF",
        },
        warm: {
          DEFAULT: "var(--color-warm, #FCFCFC)",
          subtle: "#F6F5F5",
        },
      },
      fontFamily: {
        serif: ["var(--font-heading)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        tamil: ["var(--font-tamil)", "sans-serif"],
      },
      screens: {
        xs: "360px",
      },
    },
  },
  plugins: [],
};

export default config;
