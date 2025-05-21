<template>
  <div
    class="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-white py-10 dark:from-gray-900 dark:to-gray-950"
  >
    <UCard
      class="mx-auto w-full max-w-md border border-gray-100 bg-white p-8 shadow-lg dark:border-gray-800 dark:bg-gray-900"
    >
      <div class="flex flex-col items-center">
        <UIcon
          name="i-lucide-user-plus"
          class="mb-2 h-16 w-16 text-blue-600 dark:text-teal-400"
        />
      </div>
      <h1
        class="mb-6 text-center text-2xl font-bold text-blue-700 dark:text-teal-400"
      >
        Create an Account
      </h1>
      <form class="flex flex-col gap-4">
        <UInput
          v-model="name"
          type="text"
          placeholder="Full Name"
          size="md"
          required
        />
        <UInput
          v-model="email"
          type="email"
          placeholder="Email address"
          size="md"
          required
        />
        <UInput
          v-model="password"
          type="password"
          placeholder="Password"
          size="md"
          required
        />
        <UButton
          color="primary"
          size="lg"
          class="mt-2 w-full"
          @click.prevent="register"
        >
          Register
        </UButton>
      </form>
      <div class="mt-4 text-center text-sm text-gray-500 dark:text-gray-300">
        Already have an account?
        <NuxtLink
          to="/login"
          class="text-blue-600 hover:underline dark:text-teal-400"
        >
          Login
        </NuxtLink>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
  import { UIcon } from '#components'
  import { ref } from 'vue'
  const name = ref('')
  const email = ref('')
  const password = ref('')
  function register() {
    // TODO: Connect to Pinia store or API
  }
</script>
