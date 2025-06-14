<template>
  <div
    class="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-white py-10 dark:from-gray-900 dark:to-gray-950"
  >
    <div
      class="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-900"
    >
      <div class="mb-6 flex items-center justify-center">
        <div
          class="boarding-pass relative mx-auto w-full max-w-lg overflow-visible"
        >
          <div class="boarding-pass-cut boarding-pass-cut-left"></div>
          <div class="boarding-pass-cut boarding-pass-cut-right"></div>
          <div
            class="boarding-pass-brand flex items-center justify-between pt-4"
          >
            <div class="flex items-center gap-2">
              <UIcon
                :name="boardingPassIcon"
                class="h-7 w-7 text-blue-500 dark:text-teal-400"
              />
              <span
                class="text-lg font-bold tracking-wide text-blue-700 capitalize dark:text-teal-300"
              >
                {{ bookingType }}
              </span>
            </div>
            <span class="text-xs font-semibold text-gray-400">
              Boarding Pass
            </span>
          </div>
          <div class="boarding-pass-content flex flex-col gap-2 pt-2 pb-4">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-xs text-gray-400">From</div>
                <div
                  class="text-base font-bold text-blue-700 dark:text-teal-400"
                >
                  {{ previewTicket.fromStation }}
                  ({{ previewTicket.fromStationCode }})
                </div>
              </div>
              <UIcon
                name="i-lucide-arrow-right"
                class="mx-4 h-6 w-6 text-gray-400"
              />
              <div>
                <div class="text-xs text-gray-400">To</div>
                <div
                  class="text-base font-bold text-blue-700 dark:text-teal-400"
                >
                  {{ previewTicket.toStation }}
                  ({{ previewTicket.toStationCode }})
                </div>
              </div>
            </div>
            <div class="mt-2 flex items-center justify-between">
              <div>
                <div class="text-xs text-gray-400 capitalize">
                  {{ bookingType }}
                </div>
                <div class="font-semibold">
                  {{ bookingType === 'train' ? trainNumber : busNumber }}
                </div>
              </div>
              <div>
                <div class="text-xs text-gray-400">Class</div>
                <div class="font-semibold">{{ previewTicket.className }}</div>
              </div>
              <div>
                <div class="text-xs text-gray-400">Date</div>
                <div class="font-semibold">{{ date }}</div>
              </div>
            </div>
            <div class="mt-2 flex items-center justify-between">
              <div>
                <div class="text-xs text-gray-400">Departure</div>
                <div class="font-semibold">
                  {{ previewTicket.departureTime }}
                </div>
              </div>
              <div>
                <div class="text-xs text-gray-400">Price</div>
                <div
                  class="text-lg font-extrabold text-green-700 dark:text-green-400"
                >
                  {{ formatAmount(previewTicket.price) }}
                </div>
              </div>
            </div>
            <div class="boarding-pass-divider my-3"></div>
            <div class="flex items-center justify-between">
              <div class="flex flex-col gap-1">
                <span class="text-xs text-gray-400">Passenger(s)</span>
                <span
                  class="text-sm font-semibold text-gray-700 dark:text-gray-200"
                >
                  {{ passengerNames.filter((n) => n).join(', ') || '—' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="mb-6 flex items-center justify-between rounded-md bg-gray-100 p-2 dark:bg-gray-800"
      >
        <div class="text-lg font-bold text-green-600 dark:text-green-400">
          {{ totalPrice }}
          <span class="text-xs text-gray-400">
            {{ previewTicket.currency }}
          </span>
        </div>
        <div class="text-xs text-gray-400">* Price per person</div>
      </div>
      <form autocomplete="off" novalidate @submit.prevent="bookTicket">
        <div class="mb-2 flex items-center gap-2">
          <label
            for="passengerCount"
            class="text-sm font-semibold text-blue-700 dark:text-teal-300"
          >
            Number of Passengers
          </label>
          <select
            id="passengerCount"
            v-model.number="passengerCount"
            class="w-24 rounded border border-blue-200 bg-white px-2 py-1 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            :aria-invalid="!!passengerCountError"
          >
            <option v-for="n in MAX_PASSENGERS" :key="n" :value="n">
              {{ n }}
            </option>
          </select>
          <span v-if="passengerCountError" class="text-xs text-red-500">
            {{ passengerCountError }}
          </span>
        </div>
        <div class="mb-4 grid grid-cols-2 gap-4">
          <div
            v-for="n in passengerCount"
            :key="n"
            class="flex flex-col gap-2 rounded-lg border border-blue-100 bg-blue-50 p-3 dark:border-gray-800 dark:bg-gray-800"
          >
            <label
              :for="`passenger-${n}`"
              class="text-xs font-semibold text-blue-700 dark:text-teal-300"
            >
              Passenger {{ n }}
            </label>
            <UInput
              :id="`passenger-${n}`"
              v-model="passengerNames[n - 1]"
              placeholder="Full Name"
              :error="passengerNameErrors[n - 1]"
              required
              class="uinput"
            />
            <span
              v-if="showPassportWarning(n - 1)"
              class="mt-1 text-xs text-yellow-600"
            >
              Name should match passport for foreigners (non-Laotian)
            </span>
          </div>
        </div>
        <div
          class="mb-4 flex justify-end text-lg font-bold text-green-700 dark:text-green-400"
        >
          Total: {{ totalPrice }}
        </div>
        <UButton
          color="primary"
          size="xl"
          class="w-full font-bold"
          type="submit"
          :disabled="!isFormValid"
        >
          <UIcon name="i-lucide-check-circle" class="mr-2" />
          Confirm Booking
        </UButton>
      </form>
      <div
        v-if="bookingSuccess"
        class="mt-6 rounded-lg bg-green-50 p-4 text-center text-green-700 dark:bg-green-900 dark:text-green-300"
      >
        Booking successful! Your ticket reference:
        <span class="font-bold">{{ bookingRef }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useFetch } from '#app'
  import { UButton, UIcon, UInput } from '#components'
  import { storeToRefs } from 'pinia'
  import { computed, onMounted, ref } from 'vue'
  import { useRoute } from 'vue-router'
  import { useTicketsStore } from '~/stores/tickets'
  const { formatAmount } = useAmountFormatter()

  const route = useRoute()
  const bookingType = route.query.bookingType as string
  const trainNumber = route.query.trainNumber as string
  const busNumber = route.query.busNumber as string
  const classId = route.query.classId as string
  const date = route.query.date as string

  const loading = ref(true)
  const previewError = ref('')

  // Pinia store
  const ticketsStore = useTicketsStore()
  const { previewTicket } = storeToRefs(ticketsStore)

  // Fetch ticket details from API/backend
  async function fetchTicketDetails() {
    loading.value = true
    previewError.value = ''
    try {
      await ticketsStore.fetchPreviewTicket(bookingType, classId)
      if (!previewTicket) {
        previewError.value = 'Ticket not found.'
        loading.value = false
        return
      }
    } catch (err) {
      previewError.value = err instanceof Error ? err.message : String(err)
    } finally {
      loading.value = false
    }
  }

  onMounted(() => {
    if ((bookingType !== 'train' && bookingType !== 'bus') || !classId) {
      navigateTo('/')
    }
    fetchTicketDetails()
  })

  const passengerCount = ref(1)
  const MAX_PASSENGERS = 6
  const MIN_PASSENGERS = 1
  const passengerNames = ref<string[]>(Array(MAX_PASSENGERS).fill(''))
  const bookingSuccess = ref(false)
  const bookingRef = ref('')

  // compute the correct icon name once, rather than in‑lining the ternary
  const boardingPassIcon = computed(() =>
    bookingType === 'train' ? 'i-lucide-train' : 'i-lucide-bus'
  )

  const passengerCountError = computed(() => {
    const count = passengerCount.value
    if (count < MIN_PASSENGERS || count > MAX_PASSENGERS) {
      return 'Must be between 1 and 6'
    }
    return ''
  })

  const passengerNameErrors = computed(() => {
    return Array.from({ length: passengerCount.value }, (_, i) => {
      if (!passengerNames.value[i] || !passengerNames.value[i].trim()) {
        return 'Required'
      }
      return ''
    })
  })

  const isFormValid = computed(() => {
    return (
      !passengerCountError.value &&
      passengerNameErrors.value.every((error) => !error)
    )
  })

  const totalPrice = computed(() => {
    const count = passengerCount.value
    const unit = parseFloat(previewTicket.price)
    return isNaN(unit) ? 0 : formatAmount(count * unit)
  })

  function showPassportWarning(index: number) {
    const name = passengerNames.value[index]
    // Show warning if name is not empty and contains non-Laotian characters (simple check)
    return !!name && /[^\u0E80-\u0EFFa-zA-Z .'-]/.test(name)
  }

  async function bookTicket() {
    bookingSuccess.value = false
    try {
      const { data, error } = await useFetch('/api/book-train', {
        method: 'POST',
        body: {
          trainNumber,
          previewTicket,
          date,
          passengerNames: passengerNames.value
            .slice(0, passengerCount.value)
            .filter((name) => name.trim() !== ''),
          passengerCount: passengerCount.value
        }
      })
      if (error.value) throw new Error(error.value.message)
      bookingRef.value =
        typeof data.value === 'object' &&
        data.value &&
        'bookingRef' in data.value
          ? (data.value as { bookingRef?: string }).bookingRef || ''
          : ''
      bookingSuccess.value = true
      passengerNames.value = Array(MAX_PASSENGERS).fill('')
      passengerCount.value = 1
    } catch (err) {
      previewError.value = err instanceof Error ? err.message : String(err)
    }
  }
</script>
