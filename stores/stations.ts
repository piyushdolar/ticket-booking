import { defineStore } from 'pinia'

export const useStationsStore = defineStore('stations', {
	state: () => ({
		trainStations: [
			'VTE',
			'LPB',
		],
		busStations: ['VTE', 'LPB', 'PKS', 'SVK'],
	}),
	actions: {
		fetchTrainStations() {
			// TODO: Implement fetch logic
		},
		fetchBusStations() {
			// TODO: Implement fetch logic
		}
	}
})
