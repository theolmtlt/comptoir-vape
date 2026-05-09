/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zenpop-bg': '#0F172A',
        'zenpop-primary': '#10B981', // Emerald
        'zenpop-secondary': '#3B82F6', // Blue
        'zenpop-accent': '#F43F5E', // Rose
      },
      fontFamily: {
        'sans': ['"Inter"', 'sans-serif'],
        'display': ['"Space Grotesk"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
