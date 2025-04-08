import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStationsStore = defineStore('stations', () => {
	const supabase = useSupabaseClient()
	const stations = ref([])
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

	return {
		stations,
		isLoadingStations,
		fetchStations
	}
})
