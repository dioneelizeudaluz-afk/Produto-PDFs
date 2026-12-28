export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF7F1',
        beige: '#F3E9DC',
        pink: '#F7D9DD',
        'pink-soft': '#FBEAEC',
        blue: '#CFE4F0',
        'blue-soft': '#E6F1F8',
        ink: '#3A3A3A',
        gold: '#C9A227'
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Nunito Sans', 'system-ui', 'sans-serif']
      },
      borderRadius: { '4xl': '2rem' }
    }
  },
  plugins: []
};
