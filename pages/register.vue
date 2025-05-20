<template>
    <div
        class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-950 py-10">
        <UCard
            class="w-full max-w-md mx-auto bg-white dark:bg-gray-900 shadow-lg border border-gray-100 dark:border-gray-800 p-8">
            <div class="flex flex-col items-center">
                <UIcon name="i-lucide-user-plus" class="w-16 h-16 text-blue-600 dark:text-teal-400 mb-2" />
            </div>
            <h1 class="text-2xl font-bold text-center text-blue-700 dark:text-teal-400 mb-6">Create an Account</h1>
            <form class="flex flex-col gap-4">
                <UInput v-model="name" type="text" placeholder="Full Name" size="md" required />
                <UInput v-model="email" type="email" placeholder="Email address" size="md" required />
                <UInput v-model="password" type="password" placeholder="Password" size="md" required />
                <UButton color="primary" size="lg" class="mt-2 w-full" @click.prevent="register">Register</UButton>
            </form>
            <div class="text-center mt-4 text-gray-500 dark:text-gray-300 text-sm">
                Already have an account?
                <NuxtLink to="/login" class="text-blue-600 dark:text-teal-400 hover:underline">Login</NuxtLink>
            </div>
        </UCard>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'
    import { UIcon } from '#components'
    const name = ref('')
    const email = ref('')
    const password = ref('')
    function register() {
        // TODO: Connect to Pinia store or API
    }
</script>
