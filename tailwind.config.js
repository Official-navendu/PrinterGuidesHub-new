/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#F97316',
          hover: '#111827',
          dark: '#111827',
        },
        navy: '#111827',
        accent: '#FFB020',
      },
    },
  },
  plugins: [],
}
