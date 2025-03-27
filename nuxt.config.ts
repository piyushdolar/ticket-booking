// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devtools: { enabled: true },

	modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt', '@nuxtjs/i18n', '@nuxtjs/supabase', '@nuxt/image', '@nuxt/icon'],

	supabase: {
		redirect: false
	},

	icon: {
		serverBundle: {
			collections: ['uil'] // <!--- this
		}
	},

	compatibilityDate: '2025-03-24'
})
