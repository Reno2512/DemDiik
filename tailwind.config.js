/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#f48c25",
        "primary-dark": "#d67615",
        "background-light": "#f8f7f5",
        "background-dark": "#221910",
        "ddd-brown": "#3E2723",
        "ddd-beige": "#D7CCC8",
        "surface-dark": "#2e241b",
        "surface-darker": "#1a120b",
        "surface-highlight": "#3c2f25",
        "card-dark": "#2d241b",
        "card-dark-lighter": "#3a2f24",
        "neutral-800": "#2d241b",
        "neutral-900": "#1a120b",
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "body": ["Manrope", "sans-serif"],
        "grotesk": ["Space Grotesk", "sans-serif"],
        "manrope": ["Manrope", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "2xl": "2.5rem",
        "3xl": "3rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
