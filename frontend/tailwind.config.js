/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#28B871',
          dark: '#1E9956',
          light: '#3ECF87',
        },
        coral: {
          DEFAULT: '#E07B54',
          dark: '#C5612E',
          light: '#F59D7E',
        },
        navy: '#1C1B2E',
      },
      fontFamily: {
        dancing: ['"Dancing Script"', 'cursive'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
