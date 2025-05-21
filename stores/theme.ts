import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    color: 'blue',
    availableColors: [
      'blue',
      'emerald',
      'rose',
      'violet',
      'amber',
      'teal',
      'indigo'
    ]
  }),
  actions: {
    setColor(color: string) {
      this.color = color
    }
  }
})
