/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Using Inter as a common modern sans-serif font
      },
      colors: {
        primary: {
          DEFAULT: '#3B82F6', // Blue-500
          dark: '#2563EB',   // Blue-600
        },
        secondary: {
          DEFAULT: '#6B7280', // Gray-500
          light: '#9CA3AF',  // Gray-400
        },
        accent: {
          DEFAULT: '#10B981', // Emerald-500
          light: '#34D399',   // Emerald-400
        },
        background: {
          DEFAULT: '#F9FAFB', // Gray-50
          dark: '#F3F4F6',    // Gray-100
        }
      }
    },
  },
  plugins: [],
}