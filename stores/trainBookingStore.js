import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTrainBookingStore = defineStore('trainBooking', () => {
	const supabase = useSupabaseClient()
	const stations = ref([])
	const departure = ref('')
	const destination = ref('')
	const date = ref('')
	const isLoading = ref(false)
	const isLoadingStations = ref(false)

	async function fetchStations() {
		isLoadingStations.value = true
		try {
			const { data, error } = await supabase.from('stations').select('*')
			if (error) {
				console.error('Error fetching stations:', error.message)
				alert('Failed to load stations.')
				return
			}
			stations.value = data
		} catch (err) {
			console.error('Unexpected error:', err)
			alert('An unexpected error occurred.')
		} finally {
			isLoadingStations.value = false
		}
	}

	async function handleBooking() {
		if (!departure.value || !destination.value || !date.value) {
			alert('Please fill in all fields.')
			return
		}

		if (departure.value === destination.value) {
			alert('Departure and destination cannot be the same.')
			return
		}

		isLoading.value = true
		try {
			// Simulate booking logic (e.g., saving to Supabase or processing payment)
			console.log('Booking details:', {
				departure: departure.value,
				destination: destination.value,
				date: date.value
			})
			alert('Ticket booked successfully!')
		} catch (err) {
			console.error('Unexpected error:', err)
			alert('An unexpected error occurred.')
		} finally {
			isLoading.value = false
		}
	}

	return {
		stations,
		departure,
		destination,
		date,
		isLoading,
		isLoadingStations,
		fetchStations,
		handleBooking
	}
})
