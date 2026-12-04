/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#142234',
          dark: '#0E1724',
          light: '#1C2E46',
          50: '#EEF2F6',
          100: '#D9E1EB',
        },
        secondary: {
          DEFAULT: '#A8422B',
          dark: '#8E341F',
          light: '#C9694E',
          50: '#FAF0EC',
          100: '#F4DDD2',
        },
        tertiary: {
          DEFAULT: '#D6AB4F',
          dark: '#B88F35',
          light: '#E2BF6F',
          50: '#FAF6ED',
        },
        neutral: {
          DEFAULT: '#222326',
          muted: '#7B776F',
          subtle: '#8A857C',
        },
        artisan: {
          bg: '#FAF7F2',
          card: '#FFFFFF',
          border: '#EFE9DE',
          surface: '#F3EDE2',
          sand: '#EDE5D7',
        },
        status: {
          inStock: {
            text: '#2F6A4F',
            bg: '#EAF3ED',
            border: '#BFE0CD',
          },
          lowStock: {
            text: '#A8422B',
            bg: '#FAF0EC',
            border: '#F4DDD2',
          },
          outOfStock: {
            text: '#8C341F',
            bg: '#FCF8F5',
            border: '#EBD6CA',
          },
        },
        artisanal: {
          bg: '#FAF7F2',
          surface: '#FFFFFF',
          card: '#FFFFFF',
          border: '#EFE9DE',
          terracotta: '#A8422B',
          'terracotta-dark': '#8E341F',
          'terracotta-light': '#FDF4F0',
          navy: '#142234',
          'navy-dark': '#0E1724',
          'navy-light': '#1C2E46',
          sand: '#F3EDE2',
          accent: '#E06C42',
          muted: '#7B776F',
          text: '#222326',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(48, 45, 41, 0.05), 0 1px 2px rgba(48, 45, 41, 0.03)',
        warm: '0 4px 12px rgba(48, 45, 41, 0.06), 0 1px 3px rgba(48, 45, 41, 0.04)',
        'warm-md': '0 8px 24px rgba(48, 45, 41, 0.08), 0 2px 6px rgba(48, 45, 41, 0.04)',
        'warm-lg': '0 16px 32px rgba(48, 45, 41, 0.10), 0 4px 12px rgba(48, 45, 41, 0.05)',
      },
      minHeight: {
        touch: '44px',
      },
      minWidth: {
        touch: '44px',
      },
    },
  },
  plugins: [],
};
