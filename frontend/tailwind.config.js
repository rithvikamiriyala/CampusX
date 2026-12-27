/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#8064E9',
          hover: '#6C4FD9',
          light: '#F0ECFF',
          surface: '#F8F7FC',
          ink: '#25233A',
          muted: '#858398',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 12px rgba(37, 35, 58, 0.04)',
        card: '0 4px 20px rgba(37, 35, 58, 0.05)',
      },
    },
  },
  plugins: [],
};
