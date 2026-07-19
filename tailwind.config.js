/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pitch: {
          DEFAULT: '#00A651',
          light: '#22C55E',
          dark: '#008540',
        },
        gold: {
          DEFAULT: '#FBBF24',
          dark: '#F59E0B',
        },
        contrast: {
          black: '#000000',
          white: '#FFFFFF',
          gray: '#F3F4F6',
          darkgray: '#E5E7EB',
        }
      },
      boxShadow: {
        'contrast-sm': '3px 3px 0px #000000',
        'contrast': '5px 5px 0px #000000',
        'contrast-lg': '8px 8px 0px #000000',
        'contrast-xl': '12px 12px 0px #000000',
        'contrast-green': '6px 6px 0px #00A651',
        'contrast-gold': '6px 6px 0px #FBBF24',
        'contrast-red': '6px 6px 0px #EF4444',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
        '6': '6px',
        '8': '8px',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      }
    },
  },
  plugins: [],
}
