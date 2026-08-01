import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        editor: {
          void: "#0A0D14",
          bg: "#10141E",
          elevated: "#161B28",
          card: "#1A1F2E",
          line: "#242A3B",
          border: "#2A3145",
        },
        ink: {
          DEFAULT: "#E7E9F4",
          muted: "#9BA3BD",
          dim: "#5B6280",
          comment: "#525A72",
        },
        accent: {
          purple: "#B39CFF",
          "purple-dim": "#8C74D6",
          cyan: "#7FE3D4",
          orange: "#F3A96E",
          red: "#F17E90",
          green: "#8FE29B",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(179,156,255,0.15), 0 8px 30px -8px rgba(127,227,212,0.15)",
        card: "0 4px 24px -8px rgba(0,0,0,0.5)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(10,13,20,1)), repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 32px)",
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
