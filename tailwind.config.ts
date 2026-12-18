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
        // Centralized Semantic Token System (v12)
        canvas: "var(--bg-canvas)",
        surface: {
          DEFAULT: "var(--bg-surface)",
          elevated: "var(--bg-surface-elevated)",
          hover: "var(--bg-surface-hover)",
          inset: "var(--bg-inset)",
        },
        "surface-2": "var(--bg-surface-elevated)",
        ink: {
          DEFAULT: "var(--text-primary)",
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          inverse: "var(--text-inverse)",
        },
        "ink-muted": "var(--text-muted)",
        line: {
          subtle: "var(--border-subtle)",
          DEFAULT: "var(--border-default)",
          strong: "var(--border-strong)",
        },
        cyber: {
          cyan: "var(--accent-cyan)",
          cyanSolid: "var(--accent-cyan-solid)",
          cyanSoft: "var(--accent-cyan-soft)",
          blue: "var(--accent-blue)",
          blueHover: "var(--accent-blue-hover)",
          purple: "var(--accent-purple)",
          purpleSoft: "var(--accent-purple-soft)",
          // Legacy aliases
          bg: "var(--bg-canvas)",
          surface: "var(--bg-surface)",
          border: "var(--border-default)",
          cyanDark: "var(--accent-cyan-solid)",
          violet: "var(--accent-purple)",
          success: "var(--status-safe)",
          warning: "var(--status-warn)",
          danger: "var(--status-danger)",
          muted: "var(--text-muted)",
        },
        status: {
          safe: "var(--status-safe)",
          safeBg: "var(--status-safe-bg)",
          warn: "var(--status-warn)",
          warnBg: "var(--status-warn-bg)",
          danger: "var(--status-danger)",
          dangerBg: "var(--status-danger-bg)",
        },
        // Moonlight / Deep Navy tonal scale (for existing secondary components)
        storm: {
          950: "#050a14",
          900: "#0b1324",
          800: "#101b33",
          700: "#162442",
          600: "#1d4ed8",
          500: "#3b82f6",
          400: "#8496b0",
          300: "#a8b6cc",
          200: "#c6d2e3",
          100: "#f1f5f9",
          50: "#f4f7fb",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
