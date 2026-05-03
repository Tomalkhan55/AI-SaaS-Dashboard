/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#7C3AED",
          cyan: "#06B6D4",
          purpleLight: "#A78BFA",
          cyanLight: "#67E8F9",
        },
        dark: {
          bg: "#0F0F1A",
          sidebar: "#13131F",
          card: "#1A1A2E",
          border: "#2A2A3E",
          hover: "#22223A",
        },
        light: {
          bg: "#F4F3FF",
          sidebar: "#FFFFFF",
          card: "#FFFFFF",
          border: "#E5E7EB",
          hover: "#F9F8FF",
        },
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #7C3AED, #06B6D4)",
      },
    },
  },
  plugins: [],
};
