import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './app/**/*.{vue,js,ts}',
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './nuxt.config.{js,ts}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#f9a8a9',
          400: '#e5575a',
          500: '#c71f24',
          600: '#b41b1f',
          700: '#991717',
          800: '#7f1515',
          900: '#611212',
        },
        secondary: {
          50: '#f0f6fc',
          100: '#dbeaf7',
          200: '#b8d5ef',
          300: '#85b8e2',
          400: '#4e97c9',
          500: '#17588a',
          600: '#134a75',
          700: '#103d62',
          800: '#0d3250',
          900: '#0a2640',
        },
        accent: {
          50: '#f0f6fc',
          100: '#dbeaf7',
          200: '#b8d5ef',
          300: '#85b8e2',
          400: '#4e97c9',
          500: '#17588a',
          600: '#134a75',
          700: '#103d62',
          800: '#0d3250',
          900: '#0a2640',
        },
        navy: {
          800: '#1a2332',
          900: '#0f1724',
          950: '#0a1019',
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(199, 31, 36, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(199, 31, 36, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
