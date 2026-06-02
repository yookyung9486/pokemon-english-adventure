import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'poke-yellow': '#FFCB05',
        'poke-yellow-dark': '#c9a004',
        'poke-blue': '#3B4CCA',
        'poke-blue-light': '#5a6fd8',
        'poke-red': '#CC0000',
        'poke-red-dark': '#9a0000',
        'poke-dark': '#1a1a2e',
        'poke-darker': '#0f0f1a',
        'poke-green': '#4CAF50',
        'poke-green-dark': '#2e7d32',
        'poke-purple': '#7b1fa2',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        game: ['Nunito', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-fast': 'float 2s ease-in-out infinite',
        'attack-right': 'attackRight 0.5s ease-in-out',
        'attack-left': 'attackLeft 0.5s ease-in-out',
        'shake': 'shake 0.4s ease-in-out',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.68,-0.55,0.27,1.55) forwards',
        'fade-up': 'fadeUp 0.35s ease-out forwards',
        'xp-float': 'xpFloat 1.2s ease-out forwards',
        'confetti-fall': 'confettiFall 3s ease-in forwards',
        'twinkle': 'twinkle 3s ease-in-out infinite alternate',
        'slide-in': 'slideIn 0.3s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        attackRight: {
          '0%': { transform: 'translateX(0)' },
          '40%': { transform: 'translateX(28px) scale(1.1)' },
          '100%': { transform: 'translateX(0)' },
        },
        attackLeft: {
          '0%': { transform: 'translateX(0)' },
          '40%': { transform: 'translateX(-28px) scale(1.1)' },
          '100%': { transform: 'translateX(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-8px)' },
          '60%': { transform: 'translateX(8px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,203,5,0.5), 0 0 40px rgba(255,203,5,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(255,203,5,1), 0 0 80px rgba(255,203,5,0.5)' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '60%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        xpFloat: {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '80%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translateY(-40px) scale(1.2)' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
        },
        twinkle: {
          '0%': { opacity: '0.2', transform: 'scale(1)' },
          '100%': { opacity: '1', transform: 'scale(1.4)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
