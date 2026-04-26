/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        dm: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        'bg': '#FAFAFA',
        'surface': '#FFFFFF',
        'blue-primary': '#1B4F8A',
        'blue-light': '#5B9BD5',
        'blue-mist': '#A8C8E8',
        'blue-dark': '#0F2A4A',
        'text-primary': '#1A1A2E',
        'text-secondary': '#6B7280',
        'border-color': '#E5EAF0',
      },
    },
  },
  plugins: [],
}
