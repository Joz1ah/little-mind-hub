/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'dirty-white': '#F5F5F0',
        'matte-black': '#1a1a1a',
        'light-blue': '#A8D8EA',
        'soft-yellow': '#FFE5A0',
        'soft-peach': '#FFDAB9',
        'button-blue': '#7CB9D4',
        'button-hover': '#6BA5C0',
      },
      backgroundImage: {
        'gradient-light': 'linear-gradient(135deg, #A8D8EA 0%, #FFE5A0 50%, #FFDAB9 100%)',
        'gradient-dark': 'linear-gradient(135deg, #2C3E50 0%, #34495E 50%, #2C3E50 100%)',
        'gradient-button': 'linear-gradient(135deg, #7CB9D4 0%, #6BA5C0 100%)',
        'gradient-button-hover': 'linear-gradient(135deg, #6BA5C0 0%, #5A94AC 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
};
