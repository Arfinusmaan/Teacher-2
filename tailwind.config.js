/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem', // 72px
        '22': '5.5rem', // 88px
        '26': '6.5rem', // 104px
        '30': '7.5rem', // 120px
      },
      colors: {
        'theme-green': {
          primary: '#16a34a',
          dark: '#166534',
          hover: '#22c55e',
        },
        'theme-blue': {
          primary: '#2563eb',
          dark: '#1e3a8a', 
          hover: '#3b82f6',
        },
        'theme-purple': {
          primary: '#7c3aed',
          dark: '#4c1d95',
          hover: '#8b5cf6',
        },
        'theme-red': {
          primary: '#dc2626',
          dark: '#7f1d1d',
          hover: '#ef4444',
        },
      },
    },
  },
  plugins: [],
};