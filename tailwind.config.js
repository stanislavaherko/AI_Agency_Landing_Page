/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0A0B',
          900: '#101012',
          800: '#161619',
          700: '#1E1E22',
          600: '#2A2A30',
          500: '#3A3A42',
        },
        warm: {
          white: '#F5F3EF',
          gray: '#A8A49C',
          dim: '#6E6B66',
        },
        brass: {
          300: '#E5C588',
          400: '#D9B26A',
          500: '#C69A4E',
          600: '#A87F3B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      maxWidth: {
        '7xl': '80rem',
      },
    },
  },
  plugins: [],
};
