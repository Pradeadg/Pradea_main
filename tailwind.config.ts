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
          "green-glow": "#4af382",
        },
        background: "#08080C",
        foreground: "#F8FAFC",
        obsidian: {
          950: "#050507",
          900: "#08080C",
          850: "#0D0E15",
          800: "#13141F",
          700: "#1A1C2B",
          600: "#27293D",
        },
        solar: {
          400: "#FF8C38",
          500: "#FF6600",
          600: "#E65300",
           glow: "#FF660066",
        },
        chrome: {
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
        },
        cyber: {
          cyan: "#38BDF8",
          purple: "#A855F7",
        }
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-bebas)", "Bebas Neue", "Impact", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        "ghost-drift": "ghostDrift 6s ease-in-out infinite alternate",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "scanline": "scanline 8s linear infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "float": "float 4s ease-in-out infinite",
      },
      keyframes: {
        ghostDrift: {
          "0%": { transform: "translate(0px, 0px) scale(1)", opacity: "0.85" },
          "50%": { transform: "translate(-8px, 4px) scale(1.02)", opacity: "0.55" },
          "100%": { transform: "translate(6px, -4px) scale(0.99)", opacity: "0.8" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", filter: "blur(20px)" },
          "50%": { opacity: "0.8", filter: "blur(35px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(1000%)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "dual-tone-split": "linear-gradient(135deg, rgba(255, 102, 0, 0.15) 0%, rgba(13, 14, 21, 0.95) 50%, rgba(56, 189, 248, 0.12) 100%)",
        "solar-glass": "linear-gradient(135deg, rgba(255, 102, 0, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
