import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        logo: ["var(--font-logo)", "var(--font-display)", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2.125rem, 1.35rem + 3.1vw, 4rem)", { lineHeight: "1.08", letterSpacing: "-0.035em" }],
        section: ["clamp(1.75rem, 1.35rem + 1.8vw, 3rem)", { lineHeight: "1.12", letterSpacing: "-0.03em" }],
        item: ["clamp(1.25rem, 1.12rem + 0.55vw, 1.625rem)", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
      },
      colors: {
        porcelain: "#EFF3F6",
        ink: "#0C2340",
        mute: "#4F6275",
        shade: "#D5DEE5",
        curing: { DEFAULT: "#3358FF", deep: "#2142D9", light: "#A9BAFF" },
        gingiva: { DEFAULT: "#F4A99A", deep: "#B5402D" },
      },
      keyframes: {
        bubble: {
          "0%": { opacity: "0", transform: "translateY(10px) scale(0.96)" },
          "100%": { opacity: "1", transform: "none" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        open: {
          "0%": { opacity: "0", transform: "translateY(-6px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        pop: {
          "0%": { transform: "scale(0.82)" },
          "60%": { transform: "scale(1.07)" },
          "100%": { transform: "scale(1)" },
        },
        orbit: {
          "100%": { transform: "rotate(360deg)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.78)" },
        },
        typing: {
          "0%, 85%": { opacity: "1" },
          "100%": { opacity: "0", visibility: "hidden" },
        },
        arrive: {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "none" },
        },
        sweep: {
          "0%": { opacity: "1", transform: "translateY(0)" },
          "92%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateY(100%)" },
        },
        tick: {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        orbit: "orbit 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "orbit-once": "orbit 0.9s cubic-bezier(0.65, 0, 0.35, 1) both",
        breathe: "breathe 1.6s ease-in-out infinite",
        typing: "typing 1.1s linear both",
        arrive: "arrive 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        sweep: "sweep 4s linear both",
        bubble: "bubble 0.55s cubic-bezier(0.22, 1, 0.36, 1) both",
        rise: "rise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        open: "open 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
        pop: "pop 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
        tick: "tick 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
