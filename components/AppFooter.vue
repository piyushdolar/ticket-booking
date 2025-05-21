<template>
    <footer class="bg-white dark:bg-gray-900 border-t dark:border-gray-800 transition-colors duration-300">
        <div
            class="container mx-auto py-6 px-4 flex flex-col md:flex-row justify-between items-center text-gray-500 dark:text-gray-400 text-sm">
            <div>&copy; {{ new Date().getFullYear() }} Ticketly. All rights reserved.</div>
            <div class="flex gap-4 mt-2 md:mt-0">
                <NuxtLink to="/privacy-and-policy" class="hover:text-blue-600 dark:hover:text-teal-400"
                    >Privacy Policy</NuxtLink
                >
                <NuxtLink to="/terms-of-service" class="hover:text-blue-600 dark:hover:text-teal-400"
                    >Terms of Service</NuxtLink
                >
            </div>
        </div>
    </footer>
</template>
