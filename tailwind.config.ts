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
          50: "#eef9f7",
          100: "#d4f0ec",
          200: "#ace0da",
          300: "#78cac1",
          400: "#42ada3",
          500: "#249188",
          600: "#17746e",
          700: "#135d59",
          800: "#0f4a47",
          900: "#0b3b3c",
          950: "#052224",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
