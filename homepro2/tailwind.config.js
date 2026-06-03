/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'sans-serif'] },
      colors: {
        primary:   { DEFAULT: '#142257', accent: '#1f3584', muted: '#9ea3b5' },
        secondary: { DEFAULT: '#15b2f5' },
        surface:   { DEFAULT: '#f3f5f9', foreground: '#545971' },
      },
    },
  },
  plugins: [],
}
