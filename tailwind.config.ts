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
        bg: "#030507",
        surface: "rgba(255,255,255,0.025)",
        border: "rgba(255,255,255,0.07)",
        "border-hi": "rgba(0,255,136,0.2)",
        accent: "#00ff88",
        "accent2": "#00d4ff",
        text: "#eef2ff",
        muted: "#374151",
        muted2: "#6b7280",
      },
      fontFamily: {
        heading: ["var(--font-bricolage)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 8px #00ff88, 0 0 16px rgba(0,255,136,0.4)" },
          "50%": { boxShadow: "0 0 4px #00ff88, 0 0 8px rgba(0,255,136,0.2)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.75)" },
        },
        bob: {
          "0%, 100%": { transform: "translateX(-50%) translateY(0)", opacity: "0.35" },
          "50%": { transform: "translateX(-50%) translateY(6px)", opacity: "0.65" },
        },
        "ticker-scroll": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        pulse: "pulse 2s ease-in-out infinite",
        bob: "bob 2s ease-in-out infinite",
        "ticker-scroll": "ticker-scroll 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
