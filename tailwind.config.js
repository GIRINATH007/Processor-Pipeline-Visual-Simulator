/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366F1',
          soft: '#A5B4FC'
        },
        danger: '#EF4444',
        warning: '#FACC15'
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15,23,42,0.25)'
      },
      borderRadius: {
        '2xl': '1.5rem'
      }
    }
  },
  plugins: []
};
