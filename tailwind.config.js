/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F2EF',
        'cream-dark': '#EAE6E1',
        stone: '#403D39',
        'stone-mid': '#6B6660',
        'stone-light': '#9E9890',
        gold: '#EC5E27',
        'gold-dark': '#D14E1A',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
