/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Theme-aware neutrals (light / dark values live in src/index.css)
        paper: 'rgb(var(--paper) / <alpha-value>)',
        'paper-2': 'rgb(var(--paper-2) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        'ink-soft': 'rgb(var(--ink-soft) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        // Fixed brand colours, identical in both themes
        pine: {
          DEFAULT: '#17493A',
          deep: '#0B2A20',
          light: '#2E6B56',
        },
        cream: '#F5EFE2',
        citrus: {
          DEFAULT: '#DFA045',
          soft: '#F3DDB8',
        },
        sage: '#9DB49D',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 24px 60px -24px rgb(11 42 32 / 0.35)',
        seal: '0 10px 30px -12px rgb(11 42 32 / 0.55)',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.22, 0.7, 0.25, 1) forwards',
        'spin-slow': 'spin-slow 28s linear infinite',
      },
    },
  },
  plugins: [],
};
