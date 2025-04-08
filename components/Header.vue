<template>
    <header class="fixed top-0 left-0 w-full z-50 shadow-md bg-white text-gray-800">
        <div class="container mx-auto px-4 py-4 flex justify-between items-center">
            <!-- Logo -->
            <NuxtLink to="/" class="text-2xl font-bold text-blue-600">
                {{ $t('logo') }}
            </NuxtLink>

            <!-- Navigation Links (Desktop) -->
            <nav class="hidden md:flex space-x-6">
                <NuxtLink to="/" class="hover:text-blue-500">
                    {{ $t('nav.home') }}
                </NuxtLink>
                <NuxtLink to="/train-booking" class="hover:text-blue-500">
                    {{ $t('nav.trainBooking') }}
                </NuxtLink>
                <NuxtLink to="/van-service" class="hover:text-blue-500">
                    {{ $t('nav.vanService') }}
                </NuxtLink>
                <NuxtLink to="/contact" class="hover:text-blue-500">
                    {{ $t('nav.contact') }}
                </NuxtLink>
            </nav>

            <!-- Login & Logout Buttons (Desktop) -->
            <div class="hidden md:flex items-center space-x-4">
                <!-- Locale Switcher -->
                <div class="flex space-x-2">
                    <NuxtLink v-for="locale in availableLocales" :key="locale.code" :to="switchLocalePath(locale.code)"
                        class="flex items-center justify-center px-4 py-2 text-blue-600 hover:bg-blue-600 hover:text-white rounded-md transition-colors duration-200">
                        <Icon name="uil:language" class="mr-2" />
                        {{ locale.name }}
                    </NuxtLink>
                </div>

                <!-- Conditional Buttons -->
                <Button v-if="!user" variant="outline" to="/login">
                    <Icon name="uil:sign-in-alt" class="mr-2" /> {{ $t('login.title') }}
                </Button>
                <Button v-if="!user" variant="primary" to="/register">
                    <Icon name="uil:user-plus" class="mr-2" /> {{ $t('register.title') }}
                </Button>
                <Button v-else variant="danger" @click="logout">
                    <Icon name="uil:power" class="mr-2" /> {{ $t('logout') }}
                </Button>
            </div>

            <!-- Mobile Menu Toggle -->
            <button @click="toggleMenu" class="md:hidden focus:outline-none text-gray-600">
                <Icon :name="isMenuOpen ? 'uil:times' : 'uil:bars'" class="w-6 h-6" />
            </button>
        </div>

        <!-- Mobile Dropdown Menu -->
        <transition name="slide-down">
            <div v-if="isMenuOpen" class="md:hidden absolute w-full left-0 z-40 shadow-md bg-white text-gray-800">
                <div class="flex flex-col space-y-2 p-4">
                    <NuxtLink to="/" class="block px-4 py-2 hover:bg-gray-100">
                        {{ $t('nav.home') }}
                    </NuxtLink>
                    <NuxtLink to="/train-booking" class="block px-4 py-2 hover:bg-gray-100">
                        {{ $t('nav.trainBooking') }}
                    </NuxtLink>
                    <NuxtLink to="/van-service" class="block px-4 py-2 hover:bg-gray-100">
                        {{ $t('nav.vanService') }}
                    </NuxtLink>
                    <NuxtLink to="/contact" class="block px-4 py-2 hover:bg-gray-100">
                        {{ $t('nav.contact') }}
                    </NuxtLink>

                    <!-- Locale Switcher -->
                    <div class="flex space-x-2">
                        <NuxtLink v-for="locale in availableLocales" :key="locale.code" :to="switchLocalePath(locale.code)"
                            class="block px-4 py-2 border rounded-md text-blue-600 border-blue-600 hover:bg-blue-600 hover:text-white">
                            {{ locale.name }}
                        </NuxtLink>
                    </div>

                    <!-- Conditional Buttons -->
                    <Button v-if="!user" variant="outline" @click="navigateTo('/login')">
                        <Icon name="uil:sign-in-alt" class="mr-2" /> {{ $t('login.title') }}
                    </Button>
                    <Button v-if="!user" variant="primary" @click="navigateTo('/register')">
                        <Icon name="uil:user-plus" class="mr-2" /> {{ $t('register.title') }}
                    </Button>
                    <Button v-else variant="danger" @click="logout">
                        <Icon name="uil:power" class="mr-2" /> {{ $t('logout') }}
                    </Button>
                </div>
            </div>
        </transition>
    </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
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

const user = ref(null)

const logout = () => {
    localStorage.removeItem('user')
    user.value = null
    router.push('/')
}

onMounted(() => {
    user.value = JSON.parse(localStorage.getItem('user'))
})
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
</style>