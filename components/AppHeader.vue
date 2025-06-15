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
        <NuxtLink
          to="/"
          class="text-xl font-bold text-blue-700 dark:text-teal-300"
        >
          Ticketly
        </NuxtLink>
        <span class="mt-[2px] text-xs text-gray-500 dark:text-gray-400">
          v{{ version || '1.0.0' }}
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
        <template v-if="user?.isActivated">
          <span
            class="mr-2 text-sm font-semibold text-gray-700 dark:text-gray-200"
          >
            {{ user.name }}
          </span>
          <UButton color="error" variant="soft" @click="logout">
            <UIcon name="lucide:log-out" class="mr-1" />
            Logout
          </UButton>
        </template>
        <template v-else>
          <UButton color="primary" variant="soft" to="/login">
            <UIcon name="lucide:log-in" class="mr-1" />
            Login
          </UButton>
          <UButton color="primary" to="/register">
            <UIcon name="lucide:user-plus" class="mr-1" />
            Register
          </UButton>
        </template>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
  import { UButton, UIcon } from '#components'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '~/stores/auth'

  const auth = useAuthStore()
  const router = useRouter()

  const user = computed(() => auth.user)

  function logout() {
    auth.logout()
    router.push('/')
  }

  const { data: version } = await useFetch('/api/version', {
    server: false // ⬅️ important: disable SSR
  })
</script>
