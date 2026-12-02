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
          DEFAULT: '#293653',
          dark: '#1C253B',
          light: '#3C4D73',
          50: '#F0F3F8',
          100: '#DCE2EE',
        },
        secondary: {
          DEFAULT: '#C65D3A', // Terracotta
          dark: '#AB4D2D',
          light: '#DB7552',
          50: '#FAF0EB',
          100: '#F5DDD4',
        },
        tertiary: {
          DEFAULT: '#D6AB4F', // Mustard gold
          dark: '#B88F35',
          light: '#E2BF6F',
          50: '#FAF6ED',
        },
        neutral: {
          DEFAULT: '#302D29', // Warm charcoal body text
          muted: '#635F59',
          subtle: '#8C877F',
        },
        artisan: {
          bg: '#FAF6F0',      // Warm cream / off-white
          card: '#FFFFFF',    // Pure white cards
          border: '#E8DFD3',  // Soft beige border
          surface: '#F4ECE1', // Soft muted surface
          sand: '#ECE4D8',
        },
        status: {
          inStock: {
            text: '#2F6A4F',
            bg: '#EAF3ED',
            border: '#BFE0CD',
          },
          lowStock: {
            text: '#C65D3A',
            bg: '#FDF0EB',
            border: '#F6C9BA',
          },
          outOfStock: {
            text: '#9E3834',
            bg: '#FAEDED',
            border: '#F2C1C0',
          },
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'warm-sm': '0 1px 3px rgba(48, 45, 41, 0.05), 0 1px 2px rgba(48, 45, 41, 0.03)',
        'warm': '0 4px 12px rgba(48, 45, 41, 0.06), 0 1px 3px rgba(48, 45, 41, 0.04)',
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
