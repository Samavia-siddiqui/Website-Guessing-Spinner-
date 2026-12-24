/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#B45309',
        'on-primary': '#FFFFFF',
        'primary-lit': '#D97706',
        'accent-gold': '#FFBA64',
        'on-accent-gold': '#14070B',
        surface: '#14070B',
        'on-surface': '#FFFFFF',
        'on-surface-secondary': '#EDD0C0',
        'surface-curtain-shadow': '#2A0810',
        'surface-curtain-mid': '#5E0F21',
        'surface-curtain-lit': '#80182E',
        'on-curtain': '#FFFFFF',
        'light-gold': '#FFBA64',
        'light-rose': '#FB7185',
        'light-emerald': '#34D399',
        'light-cyan': '#38BDF8',
        'light-amber': '#F59E0B',
        'wheel-espresso': '#3B1712',
        'wheel-plum': '#4A1228',
        'wheel-cream': '#F5E6D3',
        'on-wheel-cream': '#2A0810',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        headline: ['"Syne"', 'sans-serif'],
        title: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        label: ['"Space Grotesk"', 'sans-serif'],
      },
      spacing: {
        'stage-pad': '48px',
      },
    },
  },
  plugins: [],
};
