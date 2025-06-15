import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return // Don't run on server (hydration-safe)

  const auth = useAuthStore()

  // Load from localStorage if not already
  if (!auth.user) {
    auth.loadUser()
  }

  // Protect routes that require auth
  if (to.meta.requiresAuth && !auth.user) {
    return navigateTo('/login', { replace: true })
  }
})
