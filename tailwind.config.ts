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
          void: "#FFFFFF",
          bg: "#F5F6FB",
          elevated: "#EEF0F8",
          card: "#FFFFFF",
          line: "#E4E7F1",
          border: "#DDE1EE",
        },
        ink: {
          DEFAULT: "#1B1F2E",
          muted: "#5B6178",
          dim: "#8A90A6",
          comment: "#A6ACC0",
        },
        accent: {
          purple: "#7C5CFA",
          "purple-dim": "#6845E0",
          cyan: "#0EA5A0",
          orange: "#F59E0B",
          red: "#EF4444",
          green: "#22C55E",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(124,92,250,0.15), 0 8px 30px -8px rgba(14,165,160,0.25)",
        card: "0 2px 10px -2px rgba(30,34,54,0.06), 0 10px 30px -8px rgba(30,34,54,0.08)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(255,255,255,1)), repeating-linear-gradient(0deg, rgba(27,31,46,0.05) 0px, rgba(27,31,46,0.05) 1px, transparent 1px, transparent 32px), repeating-linear-gradient(90deg, rgba(27,31,46,0.05) 0px, rgba(27,31,46,0.05) 1px, transparent 1px, transparent 32px)",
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
