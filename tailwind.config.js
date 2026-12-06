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
        obsidian: {
          950: '#06080B',
          900: '#0B0E14',
          850: '#11151E',
          800: '#171E2B',
          750: '#1E2637',
          700: '#283347',
        },
        ev: {
          cyan: '#00F0FF',
          blue: '#00D2FF',
          accent: '#0284C7',
          dark: '#034569',
        },
        solar: {
          lime: '#4ADE80',
          green: '#10B981',
          accent: '#059669',
          dark: '#064E3B',
        },
        petrol: {
          gold: '#FBBF24',
          amber: '#F59E0B',
          crimson: '#EF4444',
          dark: '#78350F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      boxShadow: {
        'glow-ev': '0 0 25px -5px rgba(0, 210, 255, 0.3)',
        'glow-solar': '0 0 25px -5px rgba(16, 185, 129, 0.3)',
        'glow-petrol': '0 0 25px -5px rgba(245, 158, 11, 0.3)',
        'card-dark': '0 8px 30px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
