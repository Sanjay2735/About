/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#2A1217',
        maroon: '#6B2A33',
        nav: '#4F242D',
        blush: '#F7C1C1',
        cream: '#FDF4F2',
        ink: '#2B1F22',
      },
      fontFamily: {
        serif: ['Marcellus', 'Georgia', 'serif'],
        accent: ['"Bodoni Moda"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
