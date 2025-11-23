/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F9FAFB",
        surface: "#FFFFFF",
        accent: "#0066FF",
        accentLight: "#00C6FF",
        textPrimary: "#111827",
        textSecondary: "#6B7280",
        borderLight: "#E5E7EB",
      },
      boxShadow: {
        card: "0 4px 12px rgba(0,0,0,0.05)",
        smooth: "0 8px 24px rgba(0,0,0,0.08)",
      },
      fontFamily: {
        sans: ["Inter", "Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
