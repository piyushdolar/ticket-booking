import { defineStore } from 'pinia'
import { useRouter } from 'vue-router'

export const useAuthStore = defineStore('auth', () => {
	const supabase = useSupabaseClient()
	const router = useRouter()
	const user = ref(null)
	const isLoading = ref(false)

	async function login(email, password) {
		isLoading.value = true
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email,
				password
			})

			if (error) {
				throw new Error(error.message)
			}
			user.value = data.user
			localStorage.setItem('user', JSON.stringify(data.session))
			router.push('/')
		} catch (err) {
			console.error('Login error:', err)
			throw err
		} finally {
			isLoading.value = false
		}
	}

	async function register(email, password) {
		isLoading.value = true
		try {
			const { data, error } = await supabase.auth.signUp({
				email,
				password
			})

			if (error) {
				throw new Error(error.message)
			}

			user.value = data.user
			localStorage.setItem('user', JSON.stringify(data.session))
			router.push('/')
		} catch (err) {
			console.error('Registration error:', err)
			throw err
		} finally {
			isLoading.value = false
		}
	}

	function logout() {
		supabase.auth.signOut()
		user.value = null
		localStorage.removeItem('user')
		router.push('/login')
	}

	async function checkAuth() {
		const { data } = await supabase.auth.getUser()
		if (data.user?.id) {
			user.value = data.user
		} else {
			user.value = null
		}
	}

	return { user, isLoading, login, logout, register, checkAuth }
})
