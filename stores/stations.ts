import { defineStore } from 'pinia'

export const useStationsStore = defineStore('stations', {
  state: () => ({
    stations: [] as Array<{
      id: number
      name: string
      code: string
      type: string
      city: string
      country: string
      createdAt: string
      updatedAt: string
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
        this.stations = data || []
      } catch (err) {
        this.error = (err as Error).message || 'Failed to fetch stations.'
      } finally {
        this.loading = false
      }
    }
  },
  getters: {
    trainStations: (state) => state.stations.filter((s) => s.type === 'train'),
    busStations: (state) => state.stations.filter((s) => s.type === 'bus'),
    trainStationOptions: (state) => (excludeCode?: string) =>
      state.stations
        .filter(
          (s) => s.type === 'train' && (!excludeCode || s.code !== excludeCode)
        )
        .map((s) => ({ label: `${s.name} (${s.code})`, code: s.code })),
    busStationOptions: (state) => (excludeCode?: string) =>
      state.stations
        .filter(
          (s) => s.type === 'bus' && (!excludeCode || s.code !== excludeCode)
        )
        .map((s) => ({ label: `${s.name} (${s.code})`, code: s.code }))
  }
})
