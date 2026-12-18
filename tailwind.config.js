/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        vermilion: {
          50: '#FEF3F0',
          100: '#FCE6E0',
          200: '#F8CCC0',
          300: '#F0A492',
          400: '#E57058',
          500: '#D3402A',
          600: '#BA331F',
          700: '#9B2818',
          800: '#7E2216',
          900: '#671E15',
          950: '#35100B',
        },
        sumi: {
          DEFAULT: '#1D2434',
          soft: '#334155',
          muted: '#64748B',
        },
        peach: {
          bg: '#FBEAE4',
          text: '#B03D27',
          border: '#F4CFC3',
        },
        paper: {
          light: '#F4F6F9',
          card: '#FFFFFF',
          dark: '#0F151E',
          darkCard: '#161F2C',
          darkElev: '#1E2939',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        kanaSans: ['"Noto Sans JP"', '"Hiragino Kaku Gothic ProN"', '"Yu Gothic"', 'sans-serif'],
        kanaSerif: ['"Noto Serif JP"', '"Hiragino Mincho ProN"', '"Yu Mincho"', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(29, 36, 52, 0.045), 0 12px 30px -14px rgba(29, 36, 52, 0.08)',
        'soft-dark': '0 4px 20px -4px rgba(0, 0, 0, 0.45), 0 16px 40px -16px rgba(0, 0, 0, 0.55)',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.65' },
          '100%': { transform: 'scale(1.55)', opacity: '0' },
        },
        'wave-bar': {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '60%': { transform: 'scale(1.03)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'shake-x': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-6px)' },
          '40%, 80%': { transform: 'translateX(6px)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.4s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'wave-bar': 'wave-bar 0.9s ease-in-out infinite',
        'pop-in': 'pop-in 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
        'shake-x': 'shake-x 0.38s ease-in-out',
        'slide-up': 'slide-up 0.28s ease-out',
      },
    },
  },
  plugins: [],
};
