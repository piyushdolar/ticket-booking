import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useVanBookingStore = defineStore('vanBooking', () => {
	const supabase = useSupabaseClient()
	const stations = ref([])
	const hotels = ref([])
	const pickupStation = ref('')
	const dropoffHotel = ref('')
	const date = ref('')
	const isLoading = ref(false)
	const isLoadingStations = ref(false)

	async function fetchStationsAndHotels() {
		isLoadingStations.value = true
		try {
			const { data: stationData, error: stationError } = await supabase.from('stations').select('*')
			if (stationError) {
				console.error('Error fetching stations:', stationError.message)
				alert('Failed to load stations.')
				return
			}
			stations.value = stationData

			const { data: hotelData, error: hotelError } = await supabase.from('hotels').select('*')
			if (hotelError) {
				console.error('Error fetching hotels:', hotelError.message)
				alert('Failed to load hotels.')
				return
			}
			hotels.value = hotelData
		} catch (err) {
			console.error('Unexpected error:', err)
			alert('An unexpected error occurred.')
		} finally {
			isLoadingStations.value = false
		}
	}

	async function handleBooking() {
		if (!pickupStation.value || !dropoffHotel.value || !date.value) {
			alert('Please fill in all fields.')
			return
		}

		isLoading.value = true
		try {
			// Simulate booking logic (e.g., saving to Supabase or processing payment)
			console.log('Booking details:', {
				pickupStation: pickupStation.value,
				dropoffHotel: dropoffHotel.value,
				date: date.value
			})
			alert('Van service booked successfully!')
		} catch (err) {
			console.error('Unexpected error:', err)
			alert('An unexpected error occurred.')
		} finally {
			isLoading.value = false
		}
	}

	return {
		stations,
		hotels,
		pickupStation,
		dropoffHotel,
		date,
		isLoading,
		isLoadingStations,
		fetchStationsAndHotels,
		handleBooking
	}
})
