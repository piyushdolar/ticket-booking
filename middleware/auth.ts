export default defineNuxtRouteMiddleware(async () => {
	const supabase = useSupabase()
	const { data } = await supabase.auth.getUser()
	if (!data.user) return navigateTo('/login')
})
