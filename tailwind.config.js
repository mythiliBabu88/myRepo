/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        raleway: ['Raleway', 'sans-serif'],
         poppins: ['var(--font-poppins)', 'sans-serif'],
            spartan: ['var(--font-spartan)', 'sans-serif'],
spartan: ['League Spartan', 'sans-serif'],
      },
      colors: {
        slateblue: '#1e4356',
      },
      letterSpacing: {
        tightest: '-0.3px',
      },
    },
  },
  plugins: [],
}


