/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0b1017',
          900: '#111923',
          800: '#182230',
          700: '#212f41',
        },
        light: {
          bg: '#f4f1ec',
          surface: '#eae5dc',
          ink: '#151921',
          muted: '#555d6b',
        },
        accent: {
          orange: '#ff7a3d',
          pink: '#ff4f8b',
          warm: '#ffa066',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
