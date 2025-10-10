/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        jet: ["JetBrainsMono-Medium"],
      },
      colors: {
        primary: "#4ADE80",
        secondary: "#2DD4BF",
        background: "#000000",
        surface: "#1A1A1A",
        surface_light: "#2A2A2A",
        white: "#FFFFFF",
        grey: "#9CA3AF",
        semi_transparent_green: "#4ADE8026",
        red: "#ff0000ff",
      },
    },
  },
  plugins: [],
};
