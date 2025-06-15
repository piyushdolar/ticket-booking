import { defineStore } from 'pinia'

export interface Station {
  id: number
  name: string
  code: string
  type: string
  city: string
  country: string
}

export interface TrainRoute {
  id: number
  fromStationId: number
  toStationId: number
  trainNumber: string
  departureTime: string
}

export interface TrainClass {
  id: number
  trainRouteId: number
  className: string
  price: string
  currency: string
}

export interface BusRoute {
  id: number
  fromStationId: number
  toStationId: number
  busNumber: string
  departureTime: string
}

export interface BusClass {
  id: number
  busRouteId: number
  className: string
  price: string
  currency: string
}

export const useAdminStore = defineStore('admin', {
  state: () => ({
    stations: [] as Station[],
    trainRoutes: [] as TrainRoute[],
    trainClasses: [] as TrainClass[],
    busRoutes: [] as BusRoute[],
    busClasses: [] as BusClass[],
    loading: false
  }),
  actions: {
    async fetchStations() {
      this.loading = true
      try {
        const res = await fetch('/api/admin/stations')
        if (!res.ok) throw new Error('Failed to fetch stations')
        this.stations = await res.json()
      } finally {
        this.loading = false
      }
    },
    async fetchTrainRoutes() {
      this.loading = true
      try {
        const res = await fetch('/api/admin/train-routes')
        if (!res.ok) throw new Error('Failed to fetch train routes')
        this.trainRoutes = await res.json()
      } finally {
        this.loading = false
      }
    },
    async fetchTrainClasses() {
      this.loading = true
      try {
        const res = await fetch('/api/admin/train-classes')
        if (!res.ok) throw new Error('Failed to fetch train classes')
        this.trainClasses = await res.json()
      } finally {
        this.loading = false
      }
    },
    async fetchBusRoutes() {
      this.loading = true
      try {
        const res = await fetch('/api/admin/bus-routes')
        if (!res.ok) throw new Error('Failed to fetch bus routes')
        this.busRoutes = await res.json()
      } finally {
        this.loading = false
      }
    },
    async fetchBusClasses() {
      this.loading = true
      try {
        const res = await fetch('/api/admin/bus-classes')
        if (!res.ok) throw new Error('Failed to fetch bus classes')
        this.busClasses = await res.json()
      } finally {
        this.loading = false
      }
    },
    async fetchAllAdminData() {
      this.loading = true
      try {
        await Promise.all([
          this.fetchStations(),
          this.fetchTrainRoutes(),
          this.fetchTrainClasses(),
          this.fetchBusRoutes(),
          this.fetchBusClasses()
        ])
      } finally {
        this.loading = false
      }
    }
  }
})
