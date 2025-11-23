/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F9FAFB",
        surface: "#FFFFFF",
        primary: "#0066FF",
        primaryLight: "#00C6FF",
        textPrimary: "#111827",
        textSecondary: "#6B7280",
        borderLight: "#E5E7EB",
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 12px rgba(0,0,0,0.05)",
        smooth: "0 8px 24px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
