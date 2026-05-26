module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF1E1E',
        'dark-red': '#C1121F',
        gold: '#FFB800',
        bg: '#0B0B0B',
        card: '#121212',
        success: '#00E676'
      },
      fontFamily: {
        poppins: ['Poppins', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: []
}
