/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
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
          text: '#222326'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

