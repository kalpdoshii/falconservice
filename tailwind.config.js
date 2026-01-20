/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6eeff',
          100: '#c0d2ff',
          200: '#97b5fc',
          300: '#6d97f9',
          400: '#4c7df5',
          500: '#0F52BA', // Primary blue
          600: '#0a41a9',
          700: '#063187',
          800: '#031f64',
          900: '#010e42',
        },
        secondary: {
          50: '#fff2ec',
          100: '#ffe0d0',
          200: '#ffc7ad',
          300: '#ffaa85',
          400: '#ff8c5d',
          500: '#FF6B35', // Secondary orange
          600: '#e54a15',
          700: '#b3340a',
          800: '#822103',
          900: '#510f00',
        },
        accent: {
          50: '#e9f7ef',
          100: '#c8ebd7',
          200: '#a3dfbc',
          300: '#7dd3a1',
          400: '#59c787',
          500: '#4CAF50', // Accent green
          600: '#3c8c43',
          700: '#2d6a33',
          800: '#1e4723',
          900: '#0f2512',
        },
        danger: '#FF5252',
        warning: '#FFC107',
        success: '#66BB6A',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 16px rgba(0, 0, 0, 0.08)',
        navbar: '0 2px 8px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};