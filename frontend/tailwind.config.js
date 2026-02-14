/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a1a1a",
        secondary: "#FBFBFB",
        accent: "#c586a5",
        "accent-dark": "#a06180",
      },
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
        serif: ["Prata", "serif"],
      },
    },
  },
  plugins: [],
}