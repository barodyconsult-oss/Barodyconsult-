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
        slateDark: {
          950: "#070B14",
          900: "#0B1120",
          850: "#111827",
          800: "#1E293B",
          700: "#334155",
        },
        champagne: {
          200: "#FEF3C7",
          300: "#FDE68A",
          400: "#F5D061",
          500: "#D4AF37",
          600: "#B48327",
          700: "#8C6218",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
      boxShadow: {
        "gold-glow": "0 0 35px -5px rgba(212, 175, 55, 0.32)",
        "gold-sm": "0 4px 20px -2px rgba(212, 175, 55, 0.22)",
        glass: "0 20px 50px rgba(0, 0, 0, 0.55)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
