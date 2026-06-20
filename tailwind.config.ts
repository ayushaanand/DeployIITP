import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--color-background))",
        brand: {
          DEFAULT: "hsl(var(--color-brand))",
          muted: "hsl(var(--color-brand) / 0.06)",
        },
        surface: "hsl(var(--color-surface))",
        action: "hsl(var(--color-action))",
        accent: "hsl(var(--color-accent))",
        prestige: "hsl(var(--color-prestige))",
        venture: "hsl(var(--color-venture))",
        society: "hsl(var(--color-society))",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        touch: "48px",
        "btn-lg": "56px",
      },
      letterSpacing: {
        widest2: "0.25em",
        widest3: "0.3em",
      },
      borderRadius: {
        card: "0.75rem",
      },
      boxShadow: {
        card: "0 1px 4px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.04)",
        "card-hover": "0 8px 24px -4px rgb(201 168 76 / 0.15), 0 2px 6px -2px rgb(0 0 0 / 0.04)",
        "glow-action": "0 0 24px -4px hsl(var(--color-action) / 0.4)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "float-delay-1": "float 4s ease-in-out 0.4s infinite",
        "float-delay-2": "float 4s ease-in-out 0.8s infinite",
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
