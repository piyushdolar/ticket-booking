<template>
  <header
    class="top-0 z-50 bg-white shadow transition-colors duration-300 dark:bg-gray-900"
  >
    <nav class="container mx-auto flex items-center justify-between px-4 py-3">
      <div class="flex items-center gap-2">
        <UIcon
          name="lucide:train"
          class="h-7 w-7 text-blue-600 dark:text-teal-400"
        />
        <span class="text-xl font-bold text-blue-700 dark:text-teal-300">
          Ticketly v1.0
        </span>
      </div>
      <ul
        class="hidden gap-6 font-medium text-gray-700 md:flex dark:text-gray-200"
      >
        <li>
          <NuxtLink to="/" class="hover:text-blue-600 dark:hover:text-teal-400">
            Home
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/about-us"
            class="hover:text-blue-600 dark:hover:text-teal-400"
          >
            About Us
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/contact-us"
            class="hover:text-blue-600 dark:hover:text-teal-400"
          >
            Contact Us
          </NuxtLink>
        </li>
      </ul>
      <div class="flex items-center gap-2">
        <UButton color="primary" variant="soft" to="/login">Login</UButton>
        <UButton color="primary" to="/register">Register</UButton>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
  import { UButton, UIcon } from '#components'
</script>
