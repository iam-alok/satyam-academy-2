/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        space: '#0a0a1a',
        'neon-blue': '#00d4ff',
        'neon-violet': '#7c3aed',
        gold: '#ffd700',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 30px rgba(0, 212, 255, 0.38)',
        violet: '0 0 32px rgba(124, 58, 237, 0.38)',
        gold: '0 0 28px rgba(255, 215, 0, 0.28)',
      },
    },
  },
  plugins: [],
};
