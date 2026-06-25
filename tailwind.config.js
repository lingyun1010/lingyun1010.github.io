/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#fffaf0',
          100: '#f7eccf',
          200: '#ead6a8',
          300: '#d6b77a',
        },
        ink: {
          900: '#251c18',
          700: '#4f382d',
          500: '#73513e',
        },
        moss: '#496b52',
        oxblood: '#8a3f38',
        brass: '#b9853b',
        dusk: '#36415f',
      },
      boxShadow: {
        page: '0 24px 80px rgba(37, 28, 24, 0.18)',
        ink: '0 0 0 1px rgba(79, 56, 45, 0.24), 0 12px 30px rgba(37, 28, 24, 0.12)',
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        parchment:
          'radial-gradient(circle at top left, rgba(255,255,255,0.72), transparent 28rem), linear-gradient(135deg, #fffaf0 0%, #f7eccf 42%, #ead6a8 100%)',
      },
    },
  },
  plugins: [],
};
