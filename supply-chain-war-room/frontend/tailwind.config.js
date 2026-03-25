/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b", // Zinc 950
        surface: "#18181b", // Zinc 900
        primary: "#3b82f6", // Blue 500
        secondary: "#6366f1", // Indigo 500
        items: "#27272a", // Zinc 800
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
        "agent-active": "#0ea5e9", // Sky 500
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
