import { defineStore } from 'pinia'

export const useStationsStore = defineStore('stations', {
  state: () => ({
    trainStations: [] as Array<{
      name: string
      code: string
      city: string
      country: string
    }>,
    busStations: [] as Array<{
      name: string
      code: string
      city: string
      country: string
    }>,
    loading: false,
    error: null as string | null
  }),
  actions: {
    async fetchStations() {
      this.loading = true
      this.error = null
      try {
        const res = await fetch('/api/stations')
        const data = await res.json()
        console.log('from store', data)
        this.trainStations = data.trainStations || []
        this.busStations = data.busStations || []
      } catch (err) {
        this.error = (err as Error).message || 'Failed to fetch stations.'
      } finally {
        this.loading = false
      }
    }
  },
  getters: {
    trainStationOptions: (state) => (excludeCode?: string) =>
      state.trainStations
        .filter((s) => !excludeCode || s.code !== excludeCode)
        .map((s) => ({ label: `${s.name} (${s.code})`, value: s.code })),
    busStationOptions: (state) => (excludeCode?: string) =>
      state.busStations
        .filter((s) => !excludeCode || s.code !== excludeCode)
        .map((s) => ({ label: `${s.name} (${s.code})`, value: s.code }))
  }
})

// In your index.vue, use the improved store and prevent duplicate station selection
// Example usage in <script setup lang="ts"> of index.vue:
//
// const stationsStore = useStationsStore()
// onMounted(() => stationsStore.fetchStations())
//
// const trainFrom = ref('')
// const trainTo = ref('')
//
// const trainFromOptions = computed(() => stationsStore.trainStationOptions(trainTo.value))
// const trainToOptions = computed(() => stationsStore.trainStationOptions(trainFrom.value))
//
// <USelectMenu :items="trainFromOptions" v-model="trainFrom" ... />
// <USelectMenu :items="trainToOptions" v-model="trainTo" ... />
