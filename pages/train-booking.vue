<template>
	<div class="flex items-center justify-center min-h-screen bg-gray-100">
		<div v-if="trainBookingStore.isLoadingStations" class="flex items-center justify-center">
			<Icon name="uil:spinner-alt" class="w-10 h-10 animate-spin text-blue-600" />
		</div>
		<div v-else class="bg-white shadow-md rounded-md p-6 w-full max-w-md">
			<h1 class="text-2xl font-semibold text-center mb-4">{{ $t('trainBooking.title') }}</h1>
			<form @submit.prevent="handleSubmit">
				<Select
					id="departure"
					label="Departure"
					v-model="trainBookingStore.departure"
					:options="[
						{ value: '', label: $t('trainBooking.selectDeparture'), disabled: true },
						...trainBookingStore.stations.map(station => ({
							value: station.name,
							label: station.name,
							disabled: station.name === trainBookingStore.destination
						}))
					]"
				/>
				<Select
					id="destination"
					label="Destination"
					v-model="trainBookingStore.destination"
					:options="[
						{ value: '', label: $t('trainBooking.selectDestination'), disabled: true },
						...trainBookingStore.stations.map(station => ({
							value: station.name,
							label: station.name,
							disabled: station.name === trainBookingStore.departure
						}))
					]"
				/>
				<div class="mb-3">
					<Input id="date" :label="$t('trainBooking.date')" type="date" v-model="trainBookingStore.date" />
				</div>
				<p v-if="formError" class="text-red-500 text-sm mb-3">{{ formError }}</p>
				<Button
					type="submit"
					class="w-full bg-blue-600 text-white py-2 rounded-md flex items-center justify-center gap-2"
					:disabled="trainBookingStore.isLoading"
				>
					<Icon v-if="trainBookingStore.isLoading" name="uil:spinner-alt" class="w-5 h-5 animate-spin" />
					<Icon v-else name="uil:ticket" class="w-5 h-5" />
					{{
						trainBookingStore.isLoading ? $t('trainBooking.loadingButton') : $t('trainBooking.submitButton')
					}}
				</Button>
			</form>
		</div>
	</div>
</template>

<script setup>
	import { useTrainBookingStore } from '@/stores/trainBookingStore'
	import { z } from 'zod'

	const trainBookingStore = useTrainBookingStore()
	const formError = ref('') // Ensure formError is a ref

	const schema = z.object({
		departure: z.string().nonempty('Departure is required'),
		destination: z.string().nonempty('Destination is required'),
		date: z.string().nonempty('Date is required') // Ensure date is validated as non-empty
	})

	function handleSubmit() {
		try {
			schema.parse({
				departure: trainBookingStore.departure,
				destination: trainBookingStore.destination,
				date: trainBookingStore.date // Validate the date field
			})
			formError.value = '' // Clear error if validation passes
			trainBookingStore.handleBooking()
		} catch (err) {
			if (err instanceof z.ZodError) {
				formError.value = err.errors[0].message // Display the first validation error
			} else {
				console.error('Unexpected error:', err)
			}
		}
	}

	onMounted(() => {
		trainBookingStore.fetchStations()
	})
</script>
