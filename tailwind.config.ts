import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#15130f",
        cream: "#faf6ed",
        gold: "#e1c38d",
        brass: "#74501d",
        rule: "#cfc5b4",
        muted: "#514c43",
      },
      fontFamily: {
        display: ["var(--display)", "Georgia", "serif"],
        sans: ["var(--sans)", "Arial", "sans-serif"],
      },
    },
  },
} satisfies Config;
