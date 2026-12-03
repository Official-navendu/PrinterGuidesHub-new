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
          DEFAULT: '#0086D6',
          hover: '#003B71',
          dark: '#003B71',
        },
        navy: '#003B71',
        accent: '#00AEEF',
      },
    },
  },
  plugins: [],
}
