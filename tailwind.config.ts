import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bordeaux: {
          DEFAULT: "#BE1E2D",
          deep: "#8F1621",
          soft: "#D63945",
          glow: "#E8524F",
          ink: "#1F0609",
        },
        gold: {
          DEFAULT: "#C9A96E",
          deep: "#A8884F",
          soft: "#E3C999",
        },
        cream: "#FBF8F4",
        bone: "#F4EFE8",
        mist: "#EEE6DA",
      },
      fontFamily: {
        display: ["ui-serif", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      transitionTimingFunction: {
        silk: "cubic-bezier(0.22, 1, 0.36, 1)",
        velvet: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(31,6,9,0.04), 0 8px 24px -8px rgba(31,6,9,0.12)",
        cardHover: "0 2px 4px rgba(31,6,9,0.05), 0 24px 48px -12px rgba(31,6,9,0.22)",
      },
    },
  },
  plugins: [],
};
export default config;
