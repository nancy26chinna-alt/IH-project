module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    screens: {
      'xs': '360px',   // Mobile: xs / default
      'sm': '640px',   // Small
      'md': '768px',   // Medium
      'lg': '1024px',  // Large
      'xl': '1280px',  // Extra Large
      '2xl': '1536px', // XXL
    },
    extend: {}
  },
  plugins: []
};
