/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: 'var(--primary)',
          600: 'var(--primary-dark)',
          900: 'var(--soft-black)'
        },
        secondary: {
          500: 'var(--electric-indigo)',
          600: '#5b4fc7'
        },
        accent: {
          500: 'var(--neon-green)',
          600: '#00e693'
        },
        'neon-green': '#00FFA3',
        'electric-indigo': '#6C5DD3',
        'neon-pink': '#FF006E',
        'cyber-yellow': '#FFBE0B',
        'soft-black': '#1C1C1E',
        'white-smoke': '#F9F9F9',
        'glass': 'rgba(255,255,255,0.06)',
        'glass-dark': 'rgba(28,28,30,0.06)'
      },
      boxShadow: {
        'glow-neon': '0 6px 24px rgba(0,255,163,0.18)',
        'glow-indigo': '0 8px 28px rgba(108,93,211,0.18)',
        'glow-pink': '0 6px 20px rgba(255,0,110,0.15)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.37)'
      },
      backgroundImage: {
        'neon-gradient': 'linear-gradient(90deg,#00FFA3 0%,#6C5DD3 50%,#FF006E 100%)',
        'cyber-gradient': 'linear-gradient(135deg,#6C5DD3 0%,#00FFA3 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)'
      },
      backdropBlur: {
        'glass': '8px'
      },
      fontFamily: {
        primary: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
}
