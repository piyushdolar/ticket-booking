import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | { name: string; email: string },
    loading: false,
    error: null as null | string
  }),
  actions: {
    async login(_email: string, _password: string) {
      // TODO: Implement login logic
    },
    async register(_name: string, _email: string, _password: string) {
      // TODO: Implement register logic
    },
    logout() {
      // TODO: Implement logout logic
    }
  }
})
