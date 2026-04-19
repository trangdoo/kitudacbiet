import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary — ocean blue
        brand: {
          50: "#eff8ff",
          100: "#dbeeff",
          200: "#b9ddff",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
        },
        // Accent — orange
        accent: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
        },
      },
    },
  },
  plugins: [],
};

export default config;
