import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0b0f0c',
          card: '#121a14',
          elevated: '#192219',
          hover: '#1f2b20',
        },
        accent: {
          DEFAULT: '#00c968',
          hover: '#00a855',
          light: '#34d77e',
          subtle: '#002e17',
          dim: 'rgba(0, 201, 104, 0.12)',
        },
        gold: {
          DEFAULT: '#c9a227',
          light: '#e5c04a',
          subtle: '#3b2e07',
        },
        border: {
          subtle: '#182219',
          DEFAULT: '#22332a',
          bright: '#2e4438',
        },
        text: {
          primary: '#e6ede7',
          secondary: '#87a08c',
          muted: '#485e4d',
        },
        success: {
          DEFAULT: '#00c968',
          subtle: '#002e17',
        },
        danger: {
          DEFAULT: '#f05c5c',
          subtle: '#3b0a0a',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-up': 'slideUp 0.25s ease-out',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
} satisfies Config
