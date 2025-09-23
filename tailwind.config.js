import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#0a0a0a',
        'background-light': '#f0f0f0',
        'background-dark': '#0a0a0a',
      },
      fontFamily: {
        'input-serif': ['input-serif', 'serif'],
        'museo-sans': ['museo-sans', 'sans-serif'],
        display: ['input-serif', 'serif'],
      },
      borderRadius: {
        DEFAULT: '0',
        lg: '0',
        xl: '0',
        full: '0'
      },
    },
  },
  plugins: [forms],
}