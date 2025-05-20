<template>
    <div
        class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-950 py-10">
        <UCard
            class="w-full max-w-md mx-auto bg-white dark:bg-gray-900 shadow-lg border border-gray-100 dark:border-gray-800 p-8">
            <div class="flex flex-col items-center">
                <UIcon name="i-lucide-user" class="w-16 h-16 text-blue-600 dark:text-teal-400 mb-2" />
            </div>
            <h1 class="text-2xl font-bold text-center text-blue-700 dark:text-teal-400 mb-6">Login to Ticketly</h1>
            <form class="flex flex-col gap-4">
                <UInput v-model="email" type="email" placeholder="Email address" size="md" required />
                <UInput v-model="password" type="password" placeholder="Password" size="md" required />
                <UButton color="primary" size="lg" class="mt-2 w-full" @click.prevent="login">Login</UButton>
            </form>
            <div class="text-center mt-4 text-gray-500 dark:text-gray-300 text-sm">
                Don't have an account?
                <NuxtLink to="/register" class="text-blue-600 dark:text-teal-400 hover:underline">Register</NuxtLink>
            </div>
        </UCard>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import { UIcon } from '#components'
    const email = ref('')
    const password = ref('')
    function login() {
        // TODO: Connect to Pinia store or API
    }
</script>
