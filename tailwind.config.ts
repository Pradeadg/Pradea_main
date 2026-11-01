import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: {
          canvas: "#141414",
          card: "#1c1c1c",
          hover: "#242424",
        },
        border: {
          subtle: "#2d2d2d",
          strong: "#393939",
        },
        text: {
          primary: "#dedede",
          body: "#c2c2c2",
          muted: "#8a8a8a",
        },
        accent: {
          gold: "#ffdd1a",
          green: "#16ca52",
        },
        "surface-canvas": "#141414",
        "surface-card": "#1c1c1c",
        "surface-hover": "#242424",
        "border-subtle": "#2d2d2d",
        "border-strong": "#393939",
        "text-primary": "#dedede",
        "text-body": "#c2c2c2",
        "text-muted": "#8a8a8a",
        "accent-gold": "#ffdd1a",
        "accent-green": "#16ca52",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 10px 40px -10px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
