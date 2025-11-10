/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: '#1F2125', // Nền chính
        primary: '#26292E',   // Nền phụ, input, bubble chat
        secondary: '#363A40', // Nền của tab active
        accent: {
          blue: '#3478F6',
          green: '#00D689',
          purple: '#C063FC',
          red: '#FF3B30',
        },
        text: {
          main: '#FFFFFF',
          secondary: '#8A8A8E', // Text phụ, timestamp
        }
      }
    },
  },
  plugins: [],
}

