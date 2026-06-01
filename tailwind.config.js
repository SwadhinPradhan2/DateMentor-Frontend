/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        aura: {
          purple: '#9B5DE5',
          'purple-deep': '#6A0DAD',
          blue: '#3B82F6',
          'blue-electric': '#00D4FF',
          pink: '#F72585',
          'pink-soft': '#FF6EC7',
          dark: '#05030F',
          'dark-2': '#0D0A1E',
          'dark-3': '#130D2B',
          'dark-card': '#1A1235',
          glass: 'rgba(255,255,255,0.04)',
        }
      },
      backgroundImage: {
        'aura-gradient': 'linear-gradient(135deg, #9B5DE5 0%, #00D4FF 50%, #F72585 100%)',
        'hero-glow': 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(155,93,229,0.3) 0%, transparent 70%)',
        'card-gradient': 'linear-gradient(135deg, rgba(155,93,229,0.15) 0%, rgba(0,212,255,0.05) 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out',
        'fade-in': 'fadeIn 0.8s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'orbit': 'orbit 10s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(155,93,229,0.4)' },
          '50%': { boxShadow: '0 0 60px rgba(155,93,229,0.8), 0 0 100px rgba(0,212,255,0.3)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        orbit: {
          from: { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' },
          to: { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
