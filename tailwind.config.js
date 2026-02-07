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
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc2fd',
          400: '#36a2fa',
          500: '#0c87f2',
          600: '#1c64f2',
          700: '#0451cf',
          800: '#0643a5',
          900: '#0a3a82',
        },
      },
      fontFamily: {
        sans: ['Almarai', 'Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'soft': 'rgba(229, 231, 235, 0.2) 0px 20px 25px -5px, rgba(229, 231, 235, 0.2) 0px 8px 10px -6px',
        'glow': '0 0 20px rgba(37, 99, 235, 0.35)',
        'card': 'rgba(229, 231, 235, 0.2) 0px 20px 25px -5px, rgba(229, 231, 235, 0.2) 0px 8px 10px -6px',
        'button': 'rgba(63, 131, 248, 0.3) 0px 10px 15px -3px, rgba(63, 131, 248, 0.3) 0px 4px 6px -4px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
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
}

