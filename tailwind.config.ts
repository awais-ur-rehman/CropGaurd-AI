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
        soil: {
          950: "#0C0A08",
          900: "#1A1612",
          800: "#2D2620",
          700: "#44392E",
          600: "#5C4E3F",
          400: "#A08B73",
          200: "#D4C4AE",
          100: "#EDE4D8",
          50:  "#F7F2EB",
        },
        leaf: {
          600: "#2D6A2E",
          500: "#3B8A3D",
          400: "#5CB85E",
          300: "#8FD490",
          200: "#C1E8C2",
        },
        blight: {
          red: "#C0392B",
          "red-soft": "#E74C3C",
        },
        rust: {
          orange: "#D4731A",
        },
        amber: {
          warn: "#D4A017",
        },
        sky: {
          blue: "#4A90D9",
        },
        cream: {
          DEFAULT: "#FAF6F0",
          warm: "#F5EDE0",
        },
      },
      fontFamily: {
        display: ['"DM Serif Display"', "serif"],
        sans: ['"DM Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      fontSize: {
        xs:   ["0.75rem",   { lineHeight: "1.5" }],
        sm:   ["0.875rem",  { lineHeight: "1.5" }],
        base: ["1.0625rem", { lineHeight: "1.5" }],
        lg:   ["1.25rem",   { lineHeight: "1.3" }],
        xl:   ["1.5rem",    { lineHeight: "1.2" }],
        "2xl": ["2rem",     { lineHeight: "1.2" }],
        "3xl": ["2.5rem",   { lineHeight: "1.1" }],
        "4xl": ["3.25rem",  { lineHeight: "1.0" }],
      },
      borderRadius: {
        sm:   "8px",
        md:   "12px",
        card: "16px",
        pill: "20px",
      },
      spacing: {
        "touch": "48px",
        "nav":   "72px",
        "nav-safe": "92px",
      },
      maxWidth: {
        app: "430px",
      },
      minHeight: {
        touch: "48px",
      },
      minWidth: {
        touch: "48px",
      },
    },
  },
  plugins: [],
};
export default config;
