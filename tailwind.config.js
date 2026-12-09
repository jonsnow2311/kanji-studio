/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'sans-serif'],
        jp: ['"Hiragino Kaku Gothic ProN"', '"Noto Sans JP"', 'sans-serif']
      }
    }
  },
  plugins: []
};
