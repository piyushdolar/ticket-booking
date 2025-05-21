<template>
  <footer
    class="border-t bg-white transition-colors duration-300 dark:border-gray-800 dark:bg-gray-900"
  >
    <div
      class="container mx-auto flex flex-col items-center justify-between px-4 py-6 text-sm text-gray-500 md:flex-row dark:text-gray-400"
    >
      <div>
        &copy; {{ new Date().getFullYear() }} Ticketly. All rights reserved.
      </div>
      <div class="mt-2 flex gap-4 md:mt-0">
        <NuxtLink
          to="/privacy-and-policy"
          class="hover:text-blue-600 dark:hover:text-teal-400"
        >
          Privacy Policy
        </NuxtLink>
        <NuxtLink
          to="/terms-of-service"
          class="hover:text-blue-600 dark:hover:text-teal-400"
        >
          Terms of Service
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>
