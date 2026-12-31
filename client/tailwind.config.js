/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: {
          light: '#F7FAFF',
          ice: '#EEF5FF',
          sky: '#E6F2FF',
          lavender: '#F3F0FF',
          dark: '#060B18',
          'dark-elevated': '#0C1427',
          'dark-card': '#101B33',
          'dark-border': '#1E2D4A',
        },
        brand: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        cyanx: {
          50: '#ECFEFF',
          100: '#CFFAFE',
          200: '#A5F3FC',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
          700: '#0E7490',
        },
        violetx: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(15, 23, 42, 0.08)',
        'soft-lg': '0 20px 50px -20px rgba(37, 99, 235, 0.14)',
        'glow-blue': '0 0 0 1px rgba(59, 130, 246, 0.25), 0 16px 40px -16px rgba(37, 99, 235, 0.35)',
        'dark-card': '0 14px 40px -18px rgba(2, 6, 23, 0.85)',
      },
      animation: {
        'float-slow': 'floatY 7s ease-in-out infinite',
        'float-med': 'floatY 5.5s ease-in-out infinite',
        'orb-drift': 'orbDrift 18s ease-in-out infinite',
        'orb-drift-rev': 'orbDriftRev 22s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 6s ease-in-out infinite',
      },
      keyframes: {
        floatY: {
          '0%, 100%': { transform: 'translate3d(0, 0px, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
        orbDrift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(28px, -22px, 0) scale(1.06)' },
        },
        orbDriftRev: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(-26px, 20px, 0) scale(1.05)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '0.85' },
        },
      },
    },
  },
  plugins: [],
};
