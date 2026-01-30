import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        black: {
          '80': 'rgba(0, 0, 0, 0.8)',
        },
        red: {
          '60': 'rgba(255, 0, 0, 0.6)',
        },
        gray: {
          '30': 'rgba(128, 128, 128, 0.3)',
        },
        modern: {
          blue: '#003366',
          lightBlue: '#0066CC',
          silver: 'rgba(0, 0, 0, 0.8)', // 80% black
          dark: '#FFFFFF',
          accent: 'rgba(255, 0, 0, 0.6)', // 60% red
          steel: 'rgba(128, 128, 128, 0.3)', // 30% grey
          platinum: '#F7FAFC',
          copper: '#B87333',
        },
      },
      boxShadow: {
        soft: '0 5px 20px rgba(0,0,0,0.05)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        }
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        fadeIn: 'fadeIn 0.3s ease-out',
        pulse: 'pulse 2s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite'
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
} satisfies Config
