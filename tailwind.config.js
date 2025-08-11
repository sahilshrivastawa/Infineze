/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"'],      // This makes Open Sans the default for font-sans
        openSans: ['"Open Sans"'],  // Optional custom class: font-openSans
      },
    },
  },
  plugins: [],
}
