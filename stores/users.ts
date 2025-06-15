import { defineStore } from 'pinia'

interface User {
  id: number
  name: string
  email: string
  isAdmin?: number
  isActivated?: number
  createdAt?: string
  updatedAt?: string
}

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [] as User[],
    loading: false
  }),
  actions: {
    async fetchUsers(): Promise<boolean> {
      this.loading = true
      try {
        const res = await fetch('/api/users', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })
        if (!res.ok) throw new Error('Failed to fetch users')
        const data = await res.json()
        this.users = data
        return true
      } catch (error) {
        // Optionally log error
        return false
      } finally {
        this.loading = false
      }
    }
  }
})
