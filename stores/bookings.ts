import { defineStore } from 'pinia'

interface Booking {
  // Define booking fields as per your schema
  id: number
  bookingRef: string
  email: string
  userId?: number
  type: string
  status: string
  paymentId?: string
  guestToken?: string
  details?: any
  createdAt: string
  updatedAt: string
}

export const useBookingsStore = defineStore('bookings', {
  state: () => ({
    loading: false,
    bookings: [] as Booking[]
  }),
  actions: {
    async fetchBookings(): Promise<boolean> {
      this.loading = true
      try {
        const res = await fetch('/api/bookings', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })
        if (!res.ok) throw new Error('Failed to fetch bookings')
        const data = await res.json()
        this.bookings = data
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
