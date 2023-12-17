const plugin = require('tailwindcss/plugin');
module.exports = {
  //purge: ['./**/*.html'],
  content: ['./src/**/*.{html,js,pug}'],
  theme: {
    extend: {
      colors: {
        baseBG: '#1E1E1E',
        lightBG: '#D9D9D9',
        theme: '#F1C761',
        'theme-light': '#FBA74A',
        'theme-lighter': '#F3E3B9',
        'theme-heavy': '#F86028',
        'theme-heavier': '#AF2F00',
        'form-text': '#272727',
        'form-border': '#555',
      },
      fontSize: {
        'text-m': ['12px', '18px'],
        'text-big-m': ['15px', '25px'],
        'subtitle-m': ['18px', '30px'],
        'slogan-m': ['30px', '40px'],
        desc: ['18px', '25px'],
        intro: ['45px', '75px'],
        'sub-title': ['25px', '37px'],
        punch: ['42px', '50px'],
        paragraph: ['25px', '40px'],
      },
      fontFamily: {
        sans: ['Noto Sans TC'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/aspect-ratio'),
    //require('@tailwindcss/forms'),
    plugin(function ({ addVariant, e }) {
      addVariant(',', '&,');
    }),
  ],
};
