export default defineNuxtRouteMiddleware(async to => {
	const authStore = useAuthStore()
	await authStore.checkAuth()

	if (['/login', '/register'].includes(to.path?.toString() || '') && authStore.user) {
		return navigateTo('/')
	}
})
