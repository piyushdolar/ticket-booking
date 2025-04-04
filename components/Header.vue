<template>
	<header
		:class="[
			'fixed top-0 left-0 w-full z-50 shadow-md',
			isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
		]"
	>
		<div class="container mx-auto px-4 py-4 flex justify-between items-center">
			<!-- Logo -->
			<NuxtLink to="/" class="text-2xl font-bold" :class="isDarkMode ? 'text-blue-400' : 'text-blue-600'">
				{{ $t('logo') }}
			</NuxtLink>

			<!-- Navigation Links (Desktop) -->
			<nav class="hidden md:flex space-x-6">
				<NuxtLink
					to="/"
					class="hover:text-blue-500"
					:class="isDarkMode ? 'hover:text-blue-400' : 'hover:text-blue-500'"
				>
					{{ $t('nav.home') }}
				</NuxtLink>
				<NuxtLink
					to="/train-booking"
					class="hover:text-blue-500"
					:class="isDarkMode ? 'hover:text-blue-400' : 'hover:text-blue-500'"
				>
					{{ $t('nav.trainBooking') }}
				</NuxtLink>
				<NuxtLink
					to="/van-service"
					class="hover:text-blue-500"
					:class="isDarkMode ? 'hover:text-blue-400' : 'hover:text-blue-500'"
				>
					{{ $t('nav.vanService') }}
				</NuxtLink>
				<NuxtLink
					to="/contact"
					class="hover:text-blue-500"
					:class="isDarkMode ? 'hover:text-blue-400' : 'hover:text-blue-500'"
				>
					{{ $t('nav.contact') }}
				</NuxtLink>
			</nav>

			<!-- Login & Register Buttons (Desktop) -->
			<div class="hidden md:flex items-center space-x-4">
				<!-- Locale Switcher -->
				<div class="flex space-x-2">
					<NuxtLink
						v-for="locale in availableLocales"
						:key="locale.code"
						:to="switchLocalePath(locale.code)"
						:class="[
							'px-4 py-2 border rounded-md hover:text-white',
							isDarkMode
								? 'text-blue-400 border-blue-400 hover:bg-blue-400'
								: 'text-blue-600 border-blue-600 hover:bg-blue-600'
						]"
					>
						{{ locale.name }}
					</NuxtLink>
				</div>

				<!-- Login & Register Buttons -->
				<Button :variant="isDarkMode ? 'outline-dark' : 'outline'" to="/login">
					<Icon name="uil:sign-in-alt" class="mr-2" /> {{ $t('login.title') }}
				</Button>
				<Button :variant="isDarkMode ? 'primary-dark' : 'primary'" to="/register">
					<Icon name="uil:user-plus" class="mr-2" /> {{ $t('register.title') }}
				</Button>
			</div>

			<!-- Mobile Menu Toggle -->
			<button
				@click="toggleMenu"
				:class="['md:hidden focus:outline-none', isDarkMode ? 'text-gray-300' : 'text-gray-600']"
			>
				<Icon :name="isMenuOpen ? 'uil:times' : 'uil:bars'" class="w-6 h-6" />
			</button>
		</div>

		<!-- Mobile Dropdown Menu -->
		<transition name="slide-down">
			<div
				v-if="isMenuOpen"
				:class="[
					'md:hidden absolute w-full left-0 z-40 shadow-md',
					isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'
				]"
			>
				<div class="flex flex-col space-y-2 p-4">
					<NuxtLink
						to="/"
						class="block px-4 py-2 hover:bg-gray-100"
						:class="isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'"
					>
						{{ $t('nav.home') }}
					</NuxtLink>
					<NuxtLink
						to="/train-booking"
						class="block px-4 py-2 hover:bg-gray-100"
						:class="isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'"
					>
						{{ $t('nav.trainBooking') }}
					</NuxtLink>
					<NuxtLink
						to="/van-service"
						class="block px-4 py-2 hover:bg-gray-100"
						:class="isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'"
					>
						{{ $t('nav.vanService') }}
					</NuxtLink>
					<NuxtLink
						to="/contact"
						class="block px-4 py-2 hover:bg-gray-100"
						:class="isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'"
					>
						{{ $t('nav.contact') }}
					</NuxtLink>

					<!-- Locale Switcher -->
					<div class="flex space-x-2">
						<NuxtLink
							v-for="locale in availableLocales"
							:key="locale.code"
							:to="switchLocalePath(locale.code)"
							:class="[
								'block px-4 py-2 border rounded-md hover:text-white',
								isDarkMode
									? 'text-blue-400 border-blue-400 hover:bg-blue-400'
									: 'text-blue-600 border-blue-600 hover:bg-blue-600'
							]"
						>
							{{ locale.name }}
						</NuxtLink>
					</div>

					<!-- Login & Register Buttons (Mobile) -->
					<Button :variant="isDarkMode ? 'outline-dark' : 'outline'" @click="navigateTo('/login')">
						<Icon name="uil:sign-in-alt" class="mr-2" /> {{ $t('login.title') }}
					</Button>
					<Button :variant="isDarkMode ? 'primary-dark' : 'primary'" @click="navigateTo('/register')">
						<Icon name="uil:user-plus" class="mr-2" /> {{ $t('register.title') }}
					</Button>
				</div>
			</div>
		</transition>
	</header>
</template>

<script setup>
	import { ref, computed } from 'vue'
	import { useRouter } from 'vue-router'
	import { useI18n } from 'vue-i18n'

	const isMenuOpen = ref(false)
	const toggleMenu = () => {
		isMenuOpen.value = !isMenuOpen.value
	}

	const { locale, locales } = useI18n()
	const switchLocalePath = useSwitchLocalePath()

	const availableLocales = computed(() => {
		return locales.value.filter(i => i.code !== locale.value)
	})

	const router = useRouter()
	const navigateTo = link => {
		router.push(link)
	}

	const isDarkMode = ref(false)
</script>

<style>
	.slide-down-enter-active,
	.slide-down-leave-active {
		transition: max-height 0.3s ease;
	}

	.slide-down-enter-from,
	.slide-down-leave-to {
		max-height: 0;
	}

	.slide-down-enter-to,
	.slide-down-leave-from {
		max-height: 500px;
		/* Adjust based on content */
	}

	/* Add dark mode styles for buttons */
	.button-outline-dark {
		color: #cbd5e1;
		border-color: #cbd5e1;
	}

	.button-outline-dark:hover {
		background-color: #cbd5e1;
		color: #1e293b;
	}

	.button-primary-dark {
		background-color: #2563eb;
		color: #ffffff;
	}

	.button-primary-dark:hover {
		background-color: #1d4ed8;
	}
</style>
