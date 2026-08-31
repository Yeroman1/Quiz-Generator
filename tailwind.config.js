/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#a855f7",
        secondary: "#3b82f6",
        success: "#4ade80",
        danger: "#f87171",
        info: "#60a5fa",
      },
      backgroundImage: {
        "gradient-purple-blue": "linear-gradient(90deg, #a855f7, #3b82f6)",
        "gradient-title": "linear-gradient(90deg, #c084fc, #60a5fa)",
      },
    },
  },
  plugins: [],
}