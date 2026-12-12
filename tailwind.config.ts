import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#11110f",
        cream: "#f6f1e7",
        gold: "#e1bc78",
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
