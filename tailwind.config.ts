// tailwind.config.ts
import type {Config} from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light:   '#E8C96A',
          dark:    '#A07830',
          muted:   '#7a6235',
        },
        obsidian: {
          DEFAULT: '#0a0a0a',
          100: '#111111',
          200: '#1a1a1a',
          300: '#232323',
          400: '#2e2e2e',
        },
        cream: {
          DEFAULT: '#f0ead8',
          muted:   '#c5b89a',
          dim:     '#8a7a62',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:    ['Raleway', 'sans-serif'],
      },
      letterSpacing: {
        luxury:  '0.35em',
        wide:    '0.18em',
        caption: '0.12em',
      },
      animation: {
        grain:   'grain 0.4s steps(1) infinite',
        shimmer: 'shimmer 5s linear infinite',
        'pulse-gold': 'pulseGold 3s ease-in-out infinite',
      },
      keyframes: {
        grain: {
          '0%,100%': {transform:'translate(0,0)'},
          '10%':     {transform:'translate(-2%,-3%)'},
          '20%':     {transform:'translate(4%,1%)'},
          '30%':     {transform:'translate(-1%,4%)'},
          '40%':     {transform:'translate(3%,-2%)'},
          '50%':     {transform:'translate(-3%,3%)'},
          '60%':     {transform:'translate(2%,-4%)'},
          '70%':     {transform:'translate(-4%,1%)'},
          '80%':     {transform:'translate(1%,2%)'},
          '90%':     {transform:'translate(3%,-1%)'},
        },
        shimmer: {
          '0%':   {backgroundPosition:'-400% center'},
          '100%': {backgroundPosition:'400% center'},
        },
        pulseGold: {
          '0%,100%': {opacity:'0.6'},
          '50%':     {opacity:'1'},
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #A07830, #E8C96A, #C9A84C, #E8C96A, #A07830)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;