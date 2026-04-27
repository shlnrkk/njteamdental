import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f4f8",
          100: "#d9e2ec",
          200: "#bcccdc",
          300: "#9fb3c8",
          400: "#829ab1",
          500: "#627d98",
          600: "#486581",
          700: "#334e68",
          800: "#243b53",
          900: "#102a43",
          950: "#0a1f33",
        },
        teal: {
          50: "#effcf9",
          100: "#c6f7e9",
          200: "#8eedd1",
          300: "#5be4b8",
          400: "#2dd4a3",
          500: "#1ab98c",
          600: "#14946f",
          700: "#0f7059",
          800: "#0b5244",
          900: "#07382f",
        },
        cream: {
          50: "#fefdfb",
          100: "#fdf8f0",
          200: "#faf1e1",
          300: "#f5e6cc",
          400: "#eddbb7",
        },
      },
      fontFamily: {
        heading: ["Manrope", "system-ui", "sans-serif"],
        body: ["Figtree", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": [
          "clamp(2.75rem, 5vw + 1rem, 4.5rem)",
          { lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "800" },
        ],
        "display": [
          "clamp(2rem, 3.5vw + 0.5rem, 3.25rem)",
          { lineHeight: "1.12", letterSpacing: "-0.025em", fontWeight: "700" },
        ],
        "display-sm": [
          "clamp(1.5rem, 2.5vw + 0.5rem, 2.25rem)",
          { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "heading": [
          "clamp(1.25rem, 1.5vw + 0.5rem, 1.75rem)",
          { lineHeight: "1.3", letterSpacing: "-0.015em", fontWeight: "600" },
        ],
        "subheading": [
          "clamp(1.05rem, 0.5vw + 0.85rem, 1.25rem)",
          { lineHeight: "1.4", fontWeight: "500" },
        ],
        "body-lg": [
          "1.125rem",
          { lineHeight: "1.65" },
        ],
        "body": [
          "1rem",
          { lineHeight: "1.65" },
        ],
        "body-sm": [
          "0.875rem",
          { lineHeight: "1.6" },
        ],
        "caption": [
          "0.8125rem",
          { lineHeight: "1.5", letterSpacing: "0.01em" },
        ],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "soft": "0 2px 15px -3px rgba(16, 42, 67, 0.06), 0 4px 6px -4px rgba(16, 42, 67, 0.04)",
        "soft-md": "0 4px 25px -5px rgba(16, 42, 67, 0.08), 0 8px 10px -6px rgba(16, 42, 67, 0.04)",
        "soft-lg": "0 10px 40px -10px rgba(16, 42, 67, 0.1), 0 15px 20px -10px rgba(16, 42, 67, 0.04)",
        "inner-soft": "inset 0 2px 4px 0 rgba(16, 42, 67, 0.04)",
      },
      maxWidth: {
        "prose": "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
