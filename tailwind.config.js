/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blade: {
          dark: '#0a0e1a',
          darker: '#050810',
          accent: '#00d4ff',
          accent2: '#7c3aed',
          silver: '#e2e8f0',
        }
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
