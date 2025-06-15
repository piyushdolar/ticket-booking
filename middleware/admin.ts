import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const auth = useAuthStore()

  // Load user only if not already loaded to avoid unnecessary calls
  if (!auth.user) {
    await auth.loadUser()
  }
  console.log(auth.user)
  // Redirect if user not logged in or not admin
  if (!auth.user?.isAdmin) {
    // return navigateTo('/login')
  }
})
