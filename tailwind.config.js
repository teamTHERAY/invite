/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FFFDF8',
          100: '#F8F0DF',
          200: '#EFE1C4',
          300: '#E3CFA6',
        },
        gold: {
          200: '#F5E1A4',
          300: '#E6C667',
          400: '#D4AF37',
          500: '#B59023',
          600: '#8A6B15',
        },
        navy: {
          950: '#060F22',
          900: '#0B1B3A',
          800: '#132952',
          700: '#1C3A70',
        },
        sage: {
          400: '#6E8576',
          500: '#556B5D',
          600: '#1A6E3C',
        },
        saffron: {
          300: '#F9BE82',
          400: '#F2994A',
          500: '#D97B29',
        },
      },
      fontFamily: {
        regal: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        swayGentle: {
          '0%, 100%': { transform: 'rotate(-2.4deg)' },
          '50%': { transform: 'rotate(2.4deg)' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-7px)' },
        },
        sealPulse: {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '70%': { transform: 'scale(1.42)', opacity: '0' },
          '100%': { transform: 'scale(1.42)', opacity: '0' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinSlowRev: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      },
      animation: {
        'sway-gentle': 'swayGentle 5.2s ease-in-out infinite',
        'sway-delayed': 'swayGentle 6.4s ease-in-out -1.8s infinite',
        'float-soft': 'floatSoft 5.4s ease-in-out infinite',
        'seal-pulse': 'sealPulse 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        'spin-slow': 'spinSlow 26s linear infinite',
        'spin-slow-rev': 'spinSlowRev 34s linear infinite',
      },
    },
  },
  plugins: [],
};
