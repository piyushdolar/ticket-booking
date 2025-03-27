<template>
    <header class="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div class="container mx-auto px-4 py-4 flex justify-between items-center">
            <!-- Logo -->
            <NuxtLink to="/" class="text-2xl font-bold text-blue-600">LaoTrainBook</NuxtLink>

            <!-- Navigation Links -->
            <nav class="hidden md:flex space-x-6">
                <NuxtLink to="/" class="hover:text-blue-500">Home</NuxtLink>
                <NuxtLink to="#" class="hover:text-blue-500">Train Booking</NuxtLink>
                <NuxtLink to="#" class="hover:text-blue-500">Private Tours</NuxtLink>
                <NuxtLink to="#" class="hover:text-blue-500">Van Service</NuxtLink>
                <NuxtLink to="/contact" class="hover:text-blue-500">Contact</NuxtLink>
            </nav>

            <!-- Login & Register Buttons -->
            <div class="hidden md:flex space-x-4">
                <NuxtLink to="/login" class="px-4 py-2 text-blue-600 border border-blue-600 rounded-md hover:bg-blue-600 hover:text-white">
                    Login
                </NuxtLink>
                <NuxtLink to="/register" class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Register
                </NuxtLink>
            </div>

            <!-- Mobile Menu -->
            <button @click="toggleMenu" class="md:hidden text-gray-600">
                <Icon name="uil:github" class="w-6 h-6" />
            </button>
        </div>

        <!-- Mobile Dropdown -->
        <div v-if="isMenuOpen" class="md:hidden bg-white shadow-md absolute w-full left-0">
            <NuxtLink to="/" class="block px-4 py-2 hover:bg-gray-100">Home</NuxtLink>
            <NuxtLink to="#" class="block px-4 py-2 hover:bg-gray-100">Train Booking</NuxtLink>
            <NuxtLink to="#" class="block px-4 py-2 hover:bg-gray-100">Private Tours</NuxtLink>
            <NuxtLink to="#" class="block px-4 py-2 hover:bg-gray-100">Van Service</NuxtLink>
            <NuxtLink to="/contact" class="block px-4 py-2 hover:bg-gray-100">Contact</NuxtLink>
            <NuxtLink to="/login" class="block px-4 py-2 text-blue-600">Login</NuxtLink>
            <NuxtLink to="/register" class="block px-4 py-2 text-white bg-blue-600">Register</NuxtLink>
        </div>
    </header>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)
const toggleMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
}
</script>