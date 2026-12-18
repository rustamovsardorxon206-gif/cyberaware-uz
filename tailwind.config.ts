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
        // Semantic Design Tokens (switch automatically between Light & Dark)
        canvas: "rgb(var(--background) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-secondary) / <alpha-value>)",
        ink: "rgb(var(--foreground) / <alpha-value>)",
        "ink-muted": "rgb(var(--muted-foreground) / <alpha-value>)",
        line: "rgb(var(--border) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-strong": "rgb(var(--accent-strong) / <alpha-value>)",

        // "Гроза" (Storm) 7-shade Cybersecurity Palette
        storm: {
          950: "#12141F",
          900: "#232739",
          800: "#383E5C",
          700: "#4F5580",
          500: "#7B81A8",
          300: "#AFB4CE",
          100: "#E4E6F0",
        },

        // Backward-compatible cyber tokens
        cyber: {
          bg: "#12141F",
          surface: "#232739",
          border: "#383E5C",
          cyan: "#22D3EE",
          cyanDark: "#0891B2",
          violet: "#4F5580",
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
          muted: "#7B81A8",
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
