/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wellness: {
          white: '#FAFAF7',
          lavender: '#EAE3F3',
          sage: '#DCE8DF',
          gold: '#C5A66A',
          purple: '#6B4C9A',
          black: '#1A1A1A',
          grey: '#F3F3F0',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
