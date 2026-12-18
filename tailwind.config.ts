import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic Design Tokens (Moonlight Navy + Electric Cobalt Blue)
        canvas: "rgb(var(--background) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-secondary) / <alpha-value>)",
        ink: "rgb(var(--foreground) / <alpha-value>)",
        "ink-muted": "rgb(var(--muted-foreground) / <alpha-value>)",
        line: "rgb(var(--border) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-strong": "rgb(var(--accent-strong) / <alpha-value>)",

        // Moonlight Midnight Navy + Electric Cobalt Spectrum
        storm: {
          950: "#0A1024",
          900: "#1A2751",
          800: "#344879",
          700: "#0B4394",
          600: "#0066E6",
          500: "#4B93F2",
          400: "#7185A8",
          300: "#B7C4D9",
          200: "#BFE0FD",
          100: "#F2F4F8",
          50: "#E3F2FD",
        },

        // Backward-compatible cyber tokens
        cyber: {
          bg: "#0A1024",
          surface: "#1A2751",
          border: "#344879",
          cyan: "#4B93F2",
          cyanDark: "#0066E6",
          violet: "#0B4394",
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
          muted: "#7185A8",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
