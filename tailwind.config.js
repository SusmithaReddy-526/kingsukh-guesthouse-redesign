/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./404.html",
    "./js/**/*.js"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          light: '#e2d5c3',
          DEFAULT: '#c5a880',
          dark: '#a3845b',
          accent: '#d4af37',
          shimmer: '#f1e8dc',
        },
        luxury: {
          black: '#0a0a0a',
          dark: '#121212',
          card: '#1a1a1a',
          border: '#2a2a2a',
          cream: '#faf8f5',
          light: '#f5f2eb',
          lightcard: '#ffffff',
          lightborder: '#e8e2d5',
          textdark: '#1f1f1f',
          textlight: '#f3f4f6',
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        outfit: ['"Outfit"', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'scale-up': 'scaleUp 15s ease-out infinite alternate',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2s ease-in-out infinite',
        'border-pulse': 'borderPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        borderPulse: {
          '0%, 100%': { borderColor: 'rgba(197, 168, 128, 0.4)' },
          '50%': { borderColor: 'rgba(197, 168, 128, 0.9)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
