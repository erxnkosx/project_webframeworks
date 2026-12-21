/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        lime: { DEFAULT: "#D4FF4F", dark: "#B8E22E" },
        ink: { DEFAULT: "#111111", muted: "#5F6368", subtle: "#8A8F98" },
        surface: { DEFAULT: "#FFFFFF", screen: "#F5F6F8", field: "#EEF0F3" },
        line: "#E3E5E9",
      },
    },
  },
  plugins: [],
};