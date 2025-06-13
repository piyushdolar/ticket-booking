// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],

  vite: {
    server: {
      fs: {
        allow: ['..'] // allow access to the project root
      }
    }
  },

  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/icon',
    '@nuxt/image',
    '@pinia/nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/eslint-module',
    '@nuxtjs/robots',
    '@nuxt/eslint' // Nuxt 3 ESLint module
  ],

  ui: {
    // No custom icons property; remove to fix type error
    fonts: false
  },

  runtimeConfig: {
    public: {
      baseUrl: 'http://localhost:3000' // Update for production
    }
  },
  compatibilityDate: '2025-05-16'
})
