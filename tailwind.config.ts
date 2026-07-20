import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      colors: {
        // ── Soulful Labs brand palette (the warm five + neutrals) ──
        cream: "#f7ede2",
        "cream-deep": "#efe3d4",
        coral: "#f28482",
        amber: "#f6bd60",
        blush: "#f5cac3",
        sage: "#84a59d",
        "sage-bright": "#9dbcb2",
        teal: "#84a59d",
        "teal-bright": "#9dbcb2",
        ink: "#2b211b",
        "ink-soft": "#3a2f27",
        clay: "#5a4a42",
        "warm-white": "#fffdfa",
        hairline: "#e4d9cc",
        sand: "#e4d9cc",
      },
      borderRadius: {
        "3xl": "1.75rem",
        "2xl": "1.25rem",
      },
      fontFamily: {
        sans: ["var(--font-instrument)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        lift: "0 24px 48px -16px rgb(43 33 27 / 0.14)",
        card: "0 1px 2px rgb(43 33 27 / 0.04), 0 12px 32px -12px rgb(43 33 27 / 0.1)",
        coral: "0 8px 24px -10px rgba(242,132,130,0.7)",
      },
      keyframes: {
        "drift-a": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(4rem,-3rem,0) scale(1.08)" },
          "66%": { transform: "translate3d(-3rem,2.5rem,0) scale(0.95)" },
        },
        "drift-b": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(-4rem,2.5rem,0) scale(0.94)" },
          "66%": { transform: "translate3d(3rem,-2rem,0) scale(1.06)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.65" },
          "50%": { opacity: "1" },
        },
        "soul-bloom": {
          "0%": { transform: "scale(0.2)", opacity: "0" },
          "60%": { transform: "scale(1.06)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "12%": { transform: "scale(1.14)" },
          "24%": { transform: "scale(1)" },
          "36%": { transform: "scale(1.07)" },
          "48%": { transform: "scale(1)" },
        },
      },
      animation: {
        "drift-a": "drift-a 26s ease-in-out infinite",
        "drift-b": "drift-b 32s ease-in-out infinite",
        breathe: "breathe 9s ease-in-out infinite",
        "soul-bloom": "soul-bloom 1.6s cubic-bezier(0.22,1,0.36,1) both",
        heartbeat: "heartbeat 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
