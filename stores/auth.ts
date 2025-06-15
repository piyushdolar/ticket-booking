import { defineStore } from 'pinia'
import { useUserStorage } from '~/composables/useUserStorage'

interface User {
  id: number
  name: string
  email: string
  isAdmin: boolean
  isActivated: boolean
}
const { setUser, clearUser, getUser } = useUserStorage()

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: {} as User | null,
    loading: false,
    error: null as string | null,
    success: null as string | null
  }),
  actions: {
    async login(email: string, password: string) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        })
        const data = await res.json()
        if (data.error) {
          this.error = data.error
          return false
        }
        if (!data.isActivated) {
          this.error = 'Please verify your email in order to login.'
          return false
        }
        this.user = {
          id: data.id,
          name: data.name,
          email: data.email,
          isAdmin: data.isAdmin,
          isActivated: !!data.isActivated
        }
        setUser(this.user)
        return true
      } catch (err) {
        this.error = (err as Error).message || 'Login failed.'
        return false
      } finally {
        this.loading = false
      }
    },
    async register(name: string, email: string, password: string) {
      this.loading = true
      this.error = null
      this.success = null
      try {
        const res = await fetch('/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        })
        const data = await res.json()
        if (data.error) {
          this.error = data.error
          return false
        }
        this.success =
          'Registration successful! Please check your email to activate your account.'
        return true
      } catch (err) {
        this.error = (err as Error).message || 'Registration failed.'
        return false
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.user = null
      clearUser()
    },
    loadUser() {
      const user = getUser()
      if (user) {
        this.user = user
      }
    }
  }
})
