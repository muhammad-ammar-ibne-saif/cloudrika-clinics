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
        porcelain: "#F5F8FF",
        sky: { DEFAULT: "#EAF0FF", deep: "#D3DFFF" },
        ink: "#0C2340",
        mute: "#4A5D7A",
        shade: "#D3DFFF",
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
        "fade-in": { "0%": { opacity: "0" } },
        "fade-out": { "100%": { opacity: "0" } },
        "dialog-in": { "0%": { opacity: "0", transform: "translate(-50%, -46%) scale(0.96)" } },
        "dialog-out": { "100%": { opacity: "0", transform: "translate(-50%, -48%) scale(0.98)" } },
        "accordion-down": { "0%": { height: "0" }, "100%": { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { "0%": { height: "var(--radix-accordion-content-height)" }, "100%": { height: "0" } },
        smile: {
          "0%, 30%": { transform: "rotate(0deg)" },
          "44%, 82%": { transform: "rotate(-90deg)" },
          "96%, 100%": { transform: "rotate(-360deg)" },
        },
        "smile-once": {
          "0%": { transform: "rotate(270deg) scale(0.4)" },
          "100%": { transform: "rotate(-90deg) scale(1)" },
        },
        blink: {
          "0%, 56%, 61%, 68%, 73%, 100%": { transform: "scaleX(1)" },
          "58.5%, 70.5%": { transform: "scaleX(0.12)" },
        },
        orbit: {
          "100%": { transform: "rotate(360deg)" },
        },
        fill: {
          "0%": { transform: "scaleX(0)" },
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
        smile: "smile 6s cubic-bezier(0.6, -0.2, 0.3, 1.25) 1.6s infinite",
        "smile-fast": "smile 1.7s cubic-bezier(0.6, -0.2, 0.3, 1.25) infinite",
        "smile-once": "smile-once 1s cubic-bezier(0.34, 1.4, 0.64, 1) both",
        blink: "blink 6s linear 1.6s infinite",
        ring: "orbit 9s linear infinite",
        "fade-in": "fade-in 0.25s ease-out both",
        "fade-out": "fade-out 0.2s ease-in both",
        "dialog-in": "dialog-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) both",
        "dialog-out": "dialog-out 0.2s ease-in both",
        "accordion-down": "accordion-down 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        "accordion-up": "accordion-up 0.25s ease-out",
        orbit: "orbit 1.6s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "orbit-once": "orbit 0.9s cubic-bezier(0.65, 0, 0.35, 1) both",
        fill: "fill 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both",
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
