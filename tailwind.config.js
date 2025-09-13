/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(200, 90%, 50%)',
        accent: 'hsl(120, 90%, 60%)',
        surface: 'hsl(210, 30%, 100%)',
        background: 'hsl(210, 30%, 95%)',
        text: 'hsl(210, 20%, 20%)',
        'price-up': 'hsl(120, 70%, 40%)',
        'price-down': 'hsl(0, 70%, 40%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 20%, 50%, 0.1)',
      },
    },
  },
  plugins: [],
}