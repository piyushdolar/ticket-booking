import { version } from './package.json'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devtools: { enabled: true },

	modules: [
		'@nuxtjs/tailwindcss',
		'@pinia/nuxt',
		'@nuxtjs/i18n',
		'@nuxt/image',
		'@nuxt/icon',
		'@nuxtjs/supabase',
		'@hypernym/nuxt-anime'
	],

	supabase: {
		redirect: false
		// useSsrCookies: false
	},

	icon: {
		serverBundle: {
			collections: ['uil']
		}
	},

	i18n: {
		locales: [
			{
				name: 'English',
				code: 'en',
				file: 'en.json'
			},
			{
				name: 'ພາສາລາວ',
				code: 'la',
				file: 'la.json'
			}
		],
		lazy: true,
		defaultLocale: 'en'
	},

	runtimeConfig: {
		public: {
			SUPABASE_URL: process.env.SUPABASE_URL,
			SUPABASE_KEY: process.env.SUPABASE_KEY,
			version
		}
	},

	build: {
		transpile: ['naive-ui']
	},

	compatibilityDate: '2025-03-24'
})
