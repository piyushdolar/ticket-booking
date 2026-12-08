// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],

  vite: {
    ssr: {
      // Bundle package-internal imports so Nitro can run its standalone output.
      noExternal: ['tailwind-variants', '@iconify/utils']
    }
  },

  devtools: { enabled: false },

  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/icon',
    '@pinia/nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots'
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
