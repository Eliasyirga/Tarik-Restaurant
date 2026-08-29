/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark Green Restaurant Palette
        brand: {
          dark: '#14532D',      // Primary Dark Green
          deep: '#0B3B24',      // Deep Green (Darkest)
          forest: '#166534',    // Secondary Forest Green
          soft: '#DCFCE7',      // Soft/Light Green
          warmwhite: '#FAFAF7', // Warm White Page Background
          card: '#FFFFFF',      // Pure White for Cards
          text: '#17201A',      // Primary Text
          muted: '#5F6B63',     // Secondary Text
          gold: '#B08D57',      // Subtle Gold Accent
          goldlight: '#F5EEDB', // Soft Gold Tint
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'Times', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
