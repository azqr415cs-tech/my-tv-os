/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: {
          950: '#04070f',
          900: '#070c17',
          850: '#0a1120',
          800: '#0e1728',
          700: '#16223a',
          600: '#1f3050',
          500: '#2b4268',
        },
        frost: {
          50: '#f4f7fb',
          100: '#e4eaf3',
          200: '#c6d2e4',
          300: '#9fb2cc',
          400: '#6d84a3',
        },
        accent: {
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
        },
        mint: {
          400: '#34d399',
          500: '#10b981',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
        rose: {
          400: '#fb7185',
          500: '#f43f5e',
        },
      },
      boxShadow: {
        focus: '0 0 0 2.5px rgba(56,189,248,0.95), 0 0 22px rgba(56,189,248,0.55), 0 14px 34px rgba(0,0,0,0.6)',
        focusSoft: '0 0 0 2px rgba(56,189,248,0.7), 0 0 14px rgba(56,189,248,0.35)',
        glass: '0 18px 40px -18px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.07)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        riseIn: { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideFromRight: { '0%': { transform: 'translateX(102%)' }, '100%': { transform: 'translateX(0)' } },
        popIn: { '0%': { opacity: '0', transform: 'scale(0.92)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        shimmer: { '0%': { backgroundPosition: '-400px 0' }, '100%': { backgroundPosition: '400px 0' } },
        scanline: { '0%, 100%': { opacity: '0.25' }, '50%': { opacity: '0.6' } },
      },
      animation: {
        fadeIn: 'fadeIn 0.25s ease-out both',
        riseIn: 'riseIn 0.4s cubic-bezier(0.22,1,0.36,1) both',
        slideFromRight: 'slideFromRight 0.34s cubic-bezier(0.22,1,0.36,1) both',
        popIn: 'popIn 0.22s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
};
