/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#e50914',
          dark: '#050505',
          panel: '#111111',
          muted: '#a3a3a3'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 35px rgba(229, 9, 20, 0.24)'
      }
    }
  },
  plugins: []
};
