/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fonts': '#2e2f33',
        'fonts-second': '#808492',
        'bg-white': '#fff',
        'blue': '#007aff',
        'blue-hover': '#0062e3',
        'grey-light': '#d7dbea',
        'grey-mid': '#c7cbd8',
        'blue-gray': '#688db5',
        'green-dark': '#3bc917',
        'green-light': '#daf8d3',
        'green-mid': '#70d058',
        'orange-dark': '#ee5338',
        'orange-light': '#f8e4d3',
        'orange-mid': '#ef735d',
        'white-traspa-80': 'rgba(255, 255, 255, 0.9)',
        'bg-grey': '#eceef6',
        'icon-color': '#97c2f0',
        'blue-light': '#e6efff',
      },
      fontFamily: {
        'primary': ['Inter-Tight', 'sans-serif'],
        'secondary': ['Inter Tight', 'sans-serif'],
        'tertiary': ['Roboto', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
