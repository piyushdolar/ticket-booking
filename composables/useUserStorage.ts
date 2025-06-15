import { useStorage } from '@vueuse/core'
import type { Ref } from 'vue'

type User = {
  id: number
  name: string
  email: string
  isAdmin: boolean
  isActivated: boolean
} | null

export const useUserStorage = () => {
  const user: Ref<User> = useStorage<User>('user', {
    id: 0,
    name: '',
    email: '',
    isAdmin: false,
    isActivated: false
  })

  function setUser(data: User) {
    user.value = data
  }

  function clearUser() {
    user.value = null
  }

  function getUser(): User {
    return user.value
  }

  return {
    user,
    setUser,
    clearUser,
    getUser
  }
}
