<template>
  <div
    class="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-100 to-white py-10 dark:from-gray-900 dark:to-gray-950"
  >
    <UCard
      class="mx-auto w-full max-w-md border border-gray-100 bg-white p-8 shadow-lg dark:border-gray-800 dark:bg-gray-900"
    >
      <div class="flex flex-col items-center">
        <UIcon
          name="i-lucide-user"
          class="mb-2 h-16 w-16 text-blue-600 dark:text-teal-400"
        />
      </div>
      <h1
        class="mb-6 text-center text-2xl font-bold text-blue-700 dark:text-teal-400"
      >
        Login to Ticketly
      </h1>
      <form class="flex flex-col gap-4" @submit.prevent="onLogin">
        <UInput
          v-model="email"
          type="email"
          placeholder="Email address"
          size="md"
          required
          :error="emailError"
        />
        <UInput
          v-model="password"
          type="password"
          placeholder="Password"
          size="md"
          required
          :error="passwordError"
        />
        <UButton
          color="primary"
          size="lg"
          class="mt-2 w-full"
          type="submit"
          :loading="auth.loading"
        >
          Login
        </UButton>
        <div v-if="auth.error" class="mt-2 text-center text-sm text-red-500">
          {{ auth.error }}
        </div>
      </form>
      <div class="mt-4 text-center text-sm text-gray-500 dark:text-gray-300">
        Don't have an account?
        <NuxtLink
          to="/register"
          class="text-blue-600 hover:underline dark:text-teal-400"
        >
          Register
        </NuxtLink>
      </div>
    </UCard>
  </div>
</template>

<script setup lang="ts">
  import { UIcon } from '#components'
  import { ref } from 'vue'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '~/stores/auth'

  const auth = useAuthStore()
  const router = useRouter()
  const email = ref('')
  const password = ref('')
  const emailError = ref('')
  const passwordError = ref('')

  function validate() {
    emailError.value = ''
    passwordError.value = ''
    let valid = true
    if (!email.value) {
      emailError.value = 'Email is required'
      valid = false
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email.value)) {
      emailError.value = 'Invalid email address'
      valid = false
    }
    if (!password.value) {
      passwordError.value = 'Password is required'
      valid = false
    }
    return valid
  }

  async function onLogin() {
    if (!validate()) return
    const ok = await auth.login(email.value, password.value)
    if (ok) {
      const user = auth.user
      if (user && user.isAdmin) {
        router.push('/admin')
      } else {
        router.push('/')
      }
    }
  }
</script>
