/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1a73e8",
          50: "#e8f0fe",
          100: "#d2e3fc",
          200: "#aecbfa",
          300: "#7baaf7",
          400: "#4285f4",
          500: "#1a73e8",
          600: "#1967d2",
          700: "#185abc",
          800: "#174ea6",
          900: "#0d3c8b",
        },
        accent: {
          DEFAULT: "#34a853",
          50: "#e6f4ea",
          100: "#ceead6",
          200: "#a8d5b5",
          300: "#81c995",
          400: "#5bb974",
          500: "#34a853",
          600: "#2e994b",
          700: "#277843",
          800: "#1e5f35",
          900: "#0f3d1f",
        },
        civic: {
          red: "#ea4335",
          yellow: "#fbbc04",
          surface: "#f8f9fa",
          border: "#dadce0",
          muted: "#5f6368",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-dot": "pulse-dot 1.4s ease-in-out infinite",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-up": "slide-up 0.4s ease-out",
        glow: "glow 2s ease-in-out infinite alternate",
        "progress-fill": "progress-fill 0.6s ease-out forwards",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 60%, 100%": { transform: "scale(1)", opacity: "0.4" },
          "30%": { transform: "scale(1.4)", opacity: "1" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          from: { boxShadow: "0 0 8px rgba(26, 115, 232, 0.4)" },
          to: { boxShadow: "0 0 20px rgba(26, 115, 232, 0.8)" },
        },
        "progress-fill": {
          from: { width: "0%" },
          to: { width: "var(--progress-width)" },
        },
      },
    },
  },
  plugins: [],
};
