/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app.vue',
    './pages/**/*.{vue,js,ts,jsx,tsx}',
    './components/**/*.{vue,js,ts,jsx,tsx}',
    './layouts/**/*.{vue,js,ts,jsx,tsx}',
    './nuxt.config.{js,ts}',
    './assets/css/**/*.{css,scss}'
  ],
  theme: {
    extend: {}
  },
  plugins: []
}
