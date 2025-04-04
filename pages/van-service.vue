<template>
	<div class="flex items-center justify-center min-h-screen bg-gray-100">
		<div v-if="vanBookingStore.isLoadingStations" class="flex items-center justify-center">
			<Icon name="uil:spinner-alt" class="w-10 h-10 animate-spin text-blue-600" />
		</div>
		<div v-else class="bg-white shadow-md rounded-md p-6 w-full max-w-md">
			<h1 class="text-2xl font-semibold text-center mb-4">{{ $t('vanBooking.title') }}</h1>
			<form @submit.prevent="handleSubmit">
				<Select
					id="pickupStation"
					label="Pick-up Train Station"
					v-model="vanBookingStore.pickupStation"
					:options="[
						{ value: '', label: $t('vanBooking.selectPickupStation'), disabled: true },
						...vanBookingStore.stations.map(station => ({
							value: station.name,
							label: station.name
						}))
					]"
				/>
				<Select
					id="dropoffHotel"
					label="Drop-off Hotel Name"
					v-model="vanBookingStore.dropoffHotel"
					:options="[
						{ value: '', label: $t('vanBooking.selectDropoffHotel'), disabled: true },
						...vanBookingStore.hotels.map(hotel => ({
							value: hotel.name,
							label: hotel.name
						}))
					]"
				/>
				<div class="mb-3">
					<Input id="date" :label="$t('vanBooking.date')" type="date" v-model="vanBookingStore.date" />
				</div>
				<p v-if="formError" class="text-red-500 text-sm mb-3">{{ formError }}</p>
				<Button
					type="submit"
					class="w-full bg-blue-600 text-white py-2 rounded-md flex items-center justify-center gap-2"
					:disabled="vanBookingStore.isLoading"
				>
					<Icon v-if="vanBookingStore.isLoading" name="uil:spinner-alt" class="w-5 h-5 animate-spin" />
					<Icon v-else name="uil:ticket" class="w-5 h-5" />
					{{ vanBookingStore.isLoading ? $t('vanBooking.loadingButton') : $t('vanBooking.submitButton') }}
				</Button>
			</form>
		</div>
	</div>
</template>

<script setup>
	import { useVanBookingStore } from '@/stores/vanBookingStore'
	import { z } from 'zod'

	const vanBookingStore = useVanBookingStore()
	const formError = ref('') // Ensure formError is a ref

	const schema = z.object({
		pickupStation: z.string().nonempty('Pick-up Train Station is required'),
		dropoffHotel: z.string().nonempty('Drop-off Hotel Name is required'),
		date: z.string().nonempty('Date is required') // Ensure date is validated as non-empty
	})

	function handleSubmit() {
		try {
			schema.parse({
				pickupStation: vanBookingStore.pickupStation,
				dropoffHotel: vanBookingStore.dropoffHotel,
				date: vanBookingStore.date // Validate the date field
			})
			formError.value = '' // Clear error if validation passes
			vanBookingStore.handleBooking()
		} catch (err) {
			if (err instanceof z.ZodError) {
				formError.value = err.errors[0].message // Display the first validation error
			} else {
				console.error('Unexpected error:', err)
			}
		}
	}

	onMounted(() => {
		vanBookingStore.fetchStationsAndHotels()
	})
</script>
