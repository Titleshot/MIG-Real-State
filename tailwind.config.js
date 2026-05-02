/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mig: {
          bg: '#050814',
          card: 'rgba(255,255,255,0.06)',
          gold: '#F5C542',
          green: '#22C55E',
          blue: '#38BDF8',
          muted: '#94A3B8',
          white: '#F8FAFC',
        },
      },
      boxShadow: {
        glow: '0 0 30px rgba(245,197,66,0.22)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

