import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef9f9",
          100: "#dcf3f2",
          200: "#b8e6e4",
          300: "#8ad6bd",
          400: "#3ec1be",
          500: "#16a6a5",
          600: "#108474",
          700: "#155e75",
          800: "#133d63",
          900: "#103b68",
          950: "#0c233c",
        },
        myomed: {
          navy: "#103B68",
          "navy-dark": "#13263E",
          teal: "#16A6A5",
          mint: "#8AD6BD",
          "teal-deep": "#108474",
          dark: "#101010",
          charcoal: "#121212",
          surface: "#FBFBFB",
          card: "#F2F2F2",
          review: "#F9F9F9",
          badge: "#F0F0F0",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "1200px",
        inner: "1100px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "hero-zoom": {
          "0%": { transform: "scale(1.06)" },
          "100%": { transform: "scale(1)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.3)", opacity: "0" },
          "100%": { transform: "scale(1.3)", opacity: "0" },
        },
        "float-soft": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-5px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "hero-zoom": "hero-zoom 6s ease-out forwards",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
        "float-soft": "float-soft 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
