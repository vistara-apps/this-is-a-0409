/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 70% 45%)',
        accent: 'hsl(160 60% 50%)',
        success: 'hsl(120 70% 40%)',
        error: 'hsl(0 70% 50%)',
        background: 'hsl(220 20% 98%)',
        surface: 'hsl(0 0% 100%)',
        neutral: {
          100: 'hsl(0 0% 95%)',
          900: 'hsl(0 0% 10%)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['2.25rem', '2.75rem'],
        'heading': ['1.5rem', '2rem'],
        'body': ['1rem', '1.5rem'],
        'caption': ['0.875rem', '1.25rem'],
      },
      fontWeight: {
        'display': '600',
        'heading': '600',
        'body': '400',
        'caption': '400',
      },
      spacing: {
        'xs': '0.5rem',
        'sm': '1rem', 
        'md': '1.5rem',
        'lg': '2rem',
        'xl': '3rem',
      },
      borderRadius: {
        'sm': '0.375rem',
        'md': '0.625rem',
        'lg': '1rem',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 1px 3px hsla(0, 0%, 0%, 0.1), 0 1px 2px hsla(0, 0%, 0%, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}