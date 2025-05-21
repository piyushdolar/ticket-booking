<template>
    <header class="bg-white dark:bg-gray-900 shadow top-0 z-50 transition-colors duration-300">
        <nav class="container mx-auto flex items-center justify-between py-3 px-4">
            <div class="flex items-center gap-2">
                <UIcon name="lucide:train" class="text-blue-600 dark:text-teal-400 w-7 h-7" />
                <span class="font-bold text-xl text-blue-700 dark:text-teal-300">Ticketly</span>
            </div>
            <ul class="hidden md:flex gap-6 text-gray-700 dark:text-gray-200 font-medium">
                <li>
                    <NuxtLink to="/" class="hover:text-blue-600 dark:hover:text-teal-400">Home</NuxtLink>
                </li>
                <li>
                    <NuxtLink to="/about-us" class="hover:text-blue-600 dark:hover:text-teal-400">About Us</NuxtLink>
                </li>
                <li>
                    <NuxtLink to="/contact-us" class="hover:text-blue-600 dark:hover:text-teal-400"
                        >Contact Us</NuxtLink
                    >
                </li>
            </ul>
            <div class="flex gap-2 items-center">
                <UButton color="primary" variant="soft" to="/login">Login</UButton>
                <UButton color="primary" to="/register">Register</UButton>
            </div>
        </nav>
    </header>
</template>

<script setup lang="ts">
    import { UButton, UIcon } from '#components'
</script>
