import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBookingStore = defineStore('booking', () => {
	const isLoading = ref(false)

	async function handleBooking(details, type) {
		if (!details.pickupStation || !details.dropoffHotel || !details.date) {
			alert('Please fill in all required fields.')
			return
		}

		isLoading.value = true
		try {
			// Simulate booking logic (e.g., saving to Supabase or processing payment)
			alert(`${type} booked successfully!`)
		} catch (err) {
			console.error('Unexpected error:', err)
			alert('An unexpected error occurred.')
		} finally {
			isLoading.value = false
		}
	}

	return {
		isLoading,
		handleBooking
	}
})
