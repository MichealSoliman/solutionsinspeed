/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./src/**/*.{html,js}",
  ],
  theme: {
    extend: {
      colors: {
        dark: '#1e293b',
        primary: '#357bcc',
        secondary: '#36326b',
        accent: '#10b981'
      }
    },
  },
  plugins: [],
}