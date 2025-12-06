/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        rupeylo: {
          DEFAULT: "#2EC4B6",
          light: "#CBF3F0",
          accent: "#FF9F1C",
          dark: "#1A1A1A",
        }
      }
    },
  },
  
  plugins: [],
  rupeylo: { DEFAULT: "#e53935", light: "#ffd6d4", accent:"#FF9F1C", dark:"#1A1A1A" }

}
