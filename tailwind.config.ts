import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'transparent', // Make background transparent to show 3D BG
        foreground: '#f8fafc',
        primary: '#D4AF37', // Gold
        secondary: '#C0C0C0', // Silver
        accent: '#B87333', // Copper
        gold: '#D4AF37',
        silver: '#C0C0C0',
        bronze: '#CD7F32',
        platinum: '#E5E4E2',
        surface: '#0a0a0a',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      },
    },
  },
  plugins: [],
};
export default config;
