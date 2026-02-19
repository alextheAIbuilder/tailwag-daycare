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
        skyblue: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#BAE6FD",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
        },
        brand: {
          green: "#22C55E",
          greenDark: "#16a34a",
          brown: "#92400e",
          brownLight: "#d97706",
          brownPale: "#fef3c7",
        },
      },
      fontFamily: {
        fredoka: ["Fredoka One", "cursive"],
        nunito: ["Nunito", "sans-serif"],
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
        "float": "float 6s ease-in-out infinite",
        "wag": "wag 1s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        wag: {
          "0%, 100%": { transform: "rotate(-15deg)" },
          "50%": { transform: "rotate(15deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
