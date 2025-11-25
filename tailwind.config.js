/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",              // main App file
    "./app/**/*.{js,jsx,ts,tsx}", // your app folder
    "./components/**/*.{js,jsx,ts,tsx}" // optional if you have a components folder
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};