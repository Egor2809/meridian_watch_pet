/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1E8',
        paper: '#FBF9F4',
        graphite: '#2B2B28',
        ink: '#1A1A18',
        forest: '#2E4739',
        sage: '#7C8B7A',
        brass: '#B08D57',
        stone: '#D9D2C5',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(176, 141, 87, 0.25)',
        softer: '0 4px 16px -4px rgba(176, 141, 87, 0.18)',
        lift: '0 20px 40px -16px rgba(43, 43, 40, 0.2)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
