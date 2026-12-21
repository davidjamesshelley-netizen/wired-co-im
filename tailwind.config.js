/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#0B1117", 900: "#111923", 800: "#16202C", 700: "#233142", 600: "#334357" },
        alabaster: { DEFAULT: "#F8F7F4", 200: "#EFEDE7", 300: "#E3E0D7" },
        amber: { 400: "#FBBF24", 500: "#F59E0B", 600: "#D97706", 700: "#B45309" },
        slate: { 650: "#475569", 900: "#0F172A" },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(245,158,11,.35), 0 18px 60px -18px rgba(245,158,11,.45)",
        card: "0 1px 0 rgba(15,23,42,.04), 0 18px 40px -24px rgba(15,23,42,.28)",
      },
      keyframes: {
        pulseDot: { "0%,100%": { opacity: ".35" }, "50%": { opacity: "1" } },
        dash: { to: { strokeDashoffset: "-200" } },
      },
      animation: { pulseDot: "pulseDot 2.4s ease-in-out infinite", dash: "dash 7s linear infinite" },
    },
  },
  plugins: [],
};
