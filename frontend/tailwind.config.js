/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      colors: { ink: "#090d18", panel: "#111827", muted: "#8993a8", accent: "#8b7cff" },
      boxShadow: { glow: "0 0 45px rgba(139,124,255,.16)" }
    }
  },
  plugins: []
};