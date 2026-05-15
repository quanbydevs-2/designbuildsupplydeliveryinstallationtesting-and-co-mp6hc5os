import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Figtree', 'system-ui', 'sans-serif'] },
      colors: {
        primary: { DEFAULT: '#22c55e', foreground: '#ffffff' },
      },
      borderRadius: { xl: '0.875rem' },
    },
  },
  plugins: [],
};
export default config;