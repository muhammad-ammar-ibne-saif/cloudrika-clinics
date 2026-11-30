import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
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
        tick: {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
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
