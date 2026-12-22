/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#0B1117", 900: "#111923", 800: "#16202C", 700: "#233142", 600: "#334357" },
        alabaster: { DEFAULT: "#F8F7F4", 200: "#EFEDE7", 300: "#E3E0D7" },
        brand: {
          lime: "#BCFA59", limeFill: "#BBF05C", limeHover: "#A4E63D", limeSoft: "#D9FD9B", limeDeep: "#4D7C0F", limeOlive: "#3F6212",
          red: "#C82F25", redDark: "#AB3028", redSoft: "#F87171", pin: "#F9F856", outline: "#050C04",
        },
        slate: { 650: "#475569", 900: "#0F172A" },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(188,250,89,.35), 0 18px 60px -18px rgba(188,250,89,.45)",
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
