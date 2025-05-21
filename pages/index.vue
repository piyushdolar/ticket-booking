<template>
  <div class="pb-14">
    <!-- Hero Section -->
    <section
      class="bg-gradient-to-br from-blue-100 to-white py-10 transition-colors duration-300 dark:from-gray-900 dark:to-gray-950"
    >
      <div class="mx-auto mb-8 max-w-4xl text-center">
        <h1
          class="mb-2 text-4xl font-extrabold text-blue-700 dark:text-teal-400"
        >
          Book Your Next Journey
        </h1>
        <p class="mb-4 text-lg text-gray-600 dark:text-gray-300">
          Fast, easy, and secure train & bus ticket booking
        </p>
        <UButton
          color="primary"
          size="xl"
          class="mt-4 px-8 py-3 text-lg font-semibold shadow-lg"
          to="#featured-tickets"
        >
          See Tickets
        </UButton>
      </div>
      <UTabs
        :items="[
          { label: 'Train', icon: 'i-lucide-train', slot: 'train' },
          { label: 'Bus', icon: 'i-lucide-bus', slot: 'bus' }
        ]"
        class="mx-auto max-w-2xl rounded-2xl bg-white/80 p-2 shadow-lg dark:bg-gray-900/80"
        tab-class="px-6 py-3 text-lg font-semibold transition-colors duration-200"
        active-tab-class="bg-blue-100 dark:bg-teal-900 text-blue-700 dark:text-teal-400 rounded-xl shadow"
        inactive-tab-class="text-gray-500 dark:text-gray-300"
      >
        <template #train>
          <form
            class="rounded-2xl border border-gray-100 p-8 dark:border-gray-800 dark:bg-gray-800"
            @submit.prevent="search('train')"
          >
            <div class="flex flex-col gap-4 md:flex-row">
              <div class="flex-1">
                <label
                  class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  From (Train Station)
                </label>
                <USelectMenu
                  v-model="trainFrom"
                  :items="trainFromOptions"
                  placeholder="Select station"
                  size="md"
                  class="w-full"
                  icon="i-lucide-map-pin"
                />
              </div>
              <div class="flex-1">
                <label
                  class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  To (Train Station)
                </label>
                <USelectMenu
                  v-model="trainTo"
                  :items="trainToOptions"
                  placeholder="Select station"
                  size="md"
                  class="w-full"
                  icon="i-lucide-map-pin"
                />
              </div>
              <div class="flex-1">
                <label
                  class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  Date
                </label>
                <UInput
                  v-model="trainDate"
                  type="date"
                  size="md"
                  class="w-full"
                  icon="i-lucide-calendar"
                />
              </div>
            </div>
            <div class="mt-6 flex justify-center">
              <UButton
                type="submit"
                color="primary"
                size="xl"
                icon="i-lucide-search"
                :disabled="!trainFrom || !trainTo || !trainDate"
                class="rounded-full px-10 py-3 font-bold shadow-lg transition-transform duration-200 hover:scale-105"
              >
                Search Train Tickets
              </UButton>
            </div>
            <div class="mt-8">
              <UCard v-if="trainLoading" class="py-8 text-center">
                <UIcon
                  name="i-lucide-loader"
                  class="text-primary mx-auto mb-2 size-8 animate-spin"
                />
                Loading trains...
              </UCard>
              <UCard
                v-else-if="trainError"
                class="py-8 text-center text-red-500"
              >
                {{ trainError }}
              </UCard>
              <UCard
                v-else-if="trainResults && trainResults.length === 0"
                class="py-8 text-center text-gray-500 dark:text-gray-400"
              >
                No trains available for this route and date.
              </UCard>
              <div
                v-else-if="trainResults && trainResults.length > 0"
                class="space-y-4"
              >
                <UCard
                  v-for="train in trainResults"
                  :key="train.trainNumber + train.departureTime"
                  class="border border-blue-100 bg-white shadow-md dark:border-teal-900 dark:bg-gray-900"
                >
                  <div
                    class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between"
                  >
                    <div class="flex items-center gap-2">
                      <UIcon
                        name="i-lucide-train"
                        class="text-primary size-6"
                      />
                      <span
                        class="text-lg font-bold text-blue-700 dark:text-teal-400"
                      >
                        Train {{ train.trainNumber }}
                      </span>
                    </div>
                    <div class="flex items-center gap-2">
                      <UIcon
                        name="i-lucide-clock"
                        class="size-5 text-gray-400"
                      />
                      <span class="text-base">{{ train.departureTime }}</span>
                    </div>
                  </div>
                  <div class="mt-3 flex flex-wrap gap-3">
                    <div
                      v-for="cls in train.classes"
                      :key="cls.className"
                      class="flex min-w-[120px] flex-col items-center rounded-lg bg-blue-50 px-4 py-2 dark:bg-teal-950"
                    >
                      <span
                        class="font-semibold text-blue-700 dark:text-teal-400"
                      >
                        {{ cls.className }}
                      </span>
                      <span
                        class="text-lg font-bold text-green-600 dark:text-green-400"
                      >
                        ${{ cls.price }}
                      </span>
                      <span class="text-xs text-gray-400">
                        {{ cls.currency }}
                      </span>
                    </div>
                  </div>
                </UCard>
              </div>
            </div>
          </form>
        </template>
        <template #bus>
          <form
            class="rounded-2xl border border-gray-100 bg-white p-8 dark:border-gray-800 dark:bg-gray-800"
            @submit.prevent="search('bus')"
          >
            <div class="flex flex-col gap-4 md:flex-row">
              <div class="flex-1">
                <label
                  class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  From (Bus Station)
                </label>
                <USelectMenu
                  v-model="busFrom"
                  :items="busFromOptions"
                  placeholder="Select station"
                  size="md"
                  class="w-full"
                  icon="i-lucide-map-pin"
                />
              </div>
              <div class="flex-1">
                <label
                  class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  To (Bus Station)
                </label>
                <USelectMenu
                  v-model="busTo"
                  :items="busToOptions"
                  placeholder="Select station"
                  size="md"
                  class="w-full"
                  icon="i-lucide-map-pin"
                />
              </div>
              <div class="flex-1">
                <label
                  class="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-200"
                >
                  Date
                </label>
                <UInput
                  v-model="busDate"
                  type="date"
                  size="md"
                  class="w-full"
                  icon="i-lucide-calendar"
                />
              </div>
            </div>
            <div class="mt-6 flex justify-center">
              <UButton
                type="submit"
                color="primary"
                size="xl"
                icon="i-lucide-search"
                :disabled="!busFrom || !busTo || !busDate"
                class="rounded-full px-10 py-3 font-bold shadow-lg transition-transform duration-200 hover:scale-105"
              >
                Search Bus Tickets
              </UButton>
            </div>
            <div class="mt-8">
              <UCard v-if="busLoading" class="py-8 text-center">
                <UIcon
                  name="i-lucide-loader"
                  class="text-primary mx-auto mb-2 size-8 animate-spin"
                />
                Loading buses...
              </UCard>
              <UCard v-else-if="busError" class="py-8 text-center text-red-500">
                {{ busError }}
              </UCard>
              <UCard
                v-else-if="busResults && busResults.length === 0"
                class="py-8 text-center text-gray-500 dark:text-gray-400"
              >
                No buses available for this route and date.
              </UCard>
              <div
                v-else-if="busResults && busResults.length > 0"
                class="space-y-4"
              >
                <UCard
                  v-for="bus in busResults"
                  :key="bus.busNumber + bus.departureTime"
                  class="border border-blue-100 bg-white shadow-md dark:border-teal-900 dark:bg-gray-900"
                >
                  <div
                    class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between"
                  >
                    <div class="flex items-center gap-2">
                      <UIcon name="i-lucide-bus" class="text-primary size-6" />
                      <span
                        class="text-lg font-bold text-blue-700 dark:text-teal-400"
                      >
                        Bus {{ bus.busNumber }}
                      </span>
                    </div>
                    <div class="flex items-center gap-2">
                      <UIcon
                        name="i-lucide-clock"
                        class="size-5 text-gray-400"
                      />
                      <span class="text-base">{{ bus.departureTime }}</span>
                    </div>
                  </div>
                  <div class="mt-3 flex flex-wrap gap-3">
                    <div
                      v-for="cls in bus.classes"
                      :key="cls.className"
                      class="flex min-w-[120px] flex-col items-center rounded-lg bg-blue-50 px-4 py-2 dark:bg-teal-950"
                    >
                      <span
                        class="font-semibold text-blue-700 dark:text-teal-400"
                      >
                        {{ cls.className }}
                      </span>
                      <span
                        class="text-lg font-bold text-green-600 dark:text-green-400"
                      >
                        ${{ cls.price }}
                      </span>
                      <span class="text-xs text-gray-400">
                        {{ cls.currency }}
                      </span>
                    </div>
                  </div>
                </UCard>
              </div>
            </div>
          </form>
        </template>
      </UTabs>
    </section>

    <!-- Featured Tickets List -->
    <section id="featured-tickets" class="mx-auto mt-10 max-w-5xl">
      <h2 class="mb-4 text-2xl font-bold text-blue-700 dark:text-teal-400">
        Featured Tickets
      </h2>
      <div class="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <TicketCard
          v-for="item in tickets"
          :key="item.id"
          :ticket="item"
          class="rounded-2xl border border-gray-100 bg-white shadow-lg transition-transform duration-200 hover:scale-105 dark:border-gray-800 dark:bg-gray-900"
        />
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="mx-auto mt-14 max-w-5xl">
      <h2
        class="mb-6 text-center text-2xl font-bold text-blue-700 dark:text-teal-400"
      >
        What Our Travelers Say
      </h2>
      <div class="grid gap-6 md:grid-cols-3">
        <UCard
          class="border border-gray-100 bg-white p-6 text-center shadow-md dark:border-gray-800 dark:bg-gray-800"
        >
          <div class="flex flex-col items-center gap-2">
            <UIcon
              name="i-lucide-user"
              class="h-8 w-8 text-blue-500 dark:text-teal-400"
            />
            <div class="font-semibold text-gray-800 dark:text-gray-100">
              Somsanith Phommasane
            </div>
            <div class="text-sm text-gray-500 dark:text-gray-300">
              “Super easy to book and the support was amazing!”
            </div>
          </div>
        </UCard>
        <UCard
          class="border border-gray-100 bg-white p-6 text-center shadow-md dark:border-gray-800 dark:bg-gray-800"
        >
          <div class="flex flex-col items-center gap-2">
            <UIcon
              name="i-lucide-user"
              class="h-8 w-8 text-blue-500 dark:text-teal-400"
            />
            <div class="font-semibold text-gray-800 dark:text-gray-100">
              Khamla Inthavong
            </div>
            <div class="text-sm text-gray-500 dark:text-gray-300">
              “Best ticket prices and very smooth experience.”
            </div>
          </div>
        </UCard>
        <UCard
          class="border border-gray-100 bg-white p-6 text-center shadow-md dark:border-gray-800 dark:bg-gray-800"
        >
          <div class="flex flex-col items-center gap-2">
            <UIcon
              name="i-lucide-user"
              class="h-8 w-8 text-blue-500 dark:text-teal-400"
            />
            <div class="font-semibold text-gray-800 dark:text-gray-100">
              Noy Chanthavong
            </div>
            <div class="text-sm text-gray-500 dark:text-gray-300">
              “I love the dark mode and how fast the site is!”
            </div>
          </div>
        </UCard>
      </div>
    </section>

    <!-- Info Cards & Accordions -->
    <section
      class="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8"
    >
      <UCard
        class="flex flex-col items-center border border-gray-100 bg-white py-10 text-center shadow-lg transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800"
      >
        <template #header>
          <div class="flex flex-col items-center">
            <div
              class="mb-3 flex items-center justify-center rounded-full bg-green-100 p-4 dark:bg-green-900"
            >
              <UIcon
                name="i-lucide-shield-check"
                class="size-10 text-green-600 dark:text-green-400"
              />
            </div>
            <span class="text-xl font-bold text-gray-800 dark:text-gray-100">
              Secure Booking
            </span>
          </div>
        </template>
        <p class="text-base text-gray-600 dark:text-gray-200">
          All transactions are encrypted and your personal data is protected
          with industry-leading security.
        </p>
      </UCard>
      <UCard
        class="flex flex-col items-center border border-gray-100 bg-white py-10 text-center shadow-lg transition-all duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800"
      >
        <template #header>
          <div class="flex flex-col items-center">
            <div
              class="mb-3 flex items-center justify-center rounded-full bg-blue-100 p-4 dark:bg-teal-900"
            >
              <UIcon
                name="lucide:clock"
                class="size-10 text-blue-600 dark:text-teal-400"
              />
            </div>
            <span class="text-xl font-bold text-gray-800 dark:text-gray-100">
              24/7 Support
            </span>
          </div>
        </template>
        <p class="text-base text-gray-600 dark:text-gray-200">
          Our friendly support team is available around the clock to assist you
          at every step.
        </p>
      </UCard>
    </section>

    <!-- Newsletter Signup -->
    <section class="mx-auto mt-14 mb-10 max-w-2xl">
      <UCard
        class="flex flex-col items-center border border-gray-100 bg-white p-8 text-center shadow-md dark:border-gray-800 dark:bg-gray-800"
      >
        <h3 class="mb-2 text-xl font-bold text-blue-700 dark:text-teal-400">
          Get Travel Deals & Updates
        </h3>
        <p class="mb-4 text-gray-600 dark:text-gray-300">
          Sign up for our newsletter to receive exclusive offers and the latest
          news.
        </p>
        <form class="mx-auto flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <UInput
            type="email"
            placeholder="Your email address"
            class="flex-1"
            size="md"
          />
          <UButton color="primary" size="md" type="submit">Subscribe</UButton>
        </form>
      </UCard>
    </section>

    <section class="mx-auto mt-14 max-w-5xl">
      <h2 class="mb-4 text-2xl font-bold text-blue-700 dark:text-teal-400">
        Frequently Asked Questions
      </h2>
      <UAccordion
        :items="faqItems"
        class="rounded-xl border border-gray-100 bg-white px-2 shadow-lg dark:border-gray-800 dark:bg-gray-800"
        :default-open="[0]"
        expand-icon="i-lucide-chevron-down"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
  import { UAccordion, UButton, UCard, UIcon, UInput, UTabs } from '#components'
  import { computed, onMounted, ref } from 'vue'
  import TicketCard from '~/components/TicketCard.vue'
  import { useStationsStore } from '~/stores/stations'
  import { useTicketsStore } from '~/stores/tickets'

  const stationsStore = useStationsStore()
  onMounted(() => stationsStore.fetchStations())

  const trainFrom = ref('')
  const trainTo = ref('')
  const busFrom = ref('')
  const busTo = ref('')

  const trainFromOptions = computed(() =>
    stationsStore.trainStationOptions(trainTo.value)
  )
  const trainToOptions = computed(() =>
    stationsStore.trainStationOptions(trainFrom.value)
  )
  const busFromOptions = computed(() =>
    stationsStore.busStationOptions(busTo.value)
  )
  const busToOptions = computed(() =>
    stationsStore.busStationOptions(busFrom.value)
  )

  const ticketsStore = useTicketsStore()
  const tickets = computed(() => ticketsStore.tickets)

  const trainDate = ref('')
  const busDate = ref('')

  // Train search result type
  interface TrainClassResult {
    className: string
    price: string
    currency: string
  }
  interface TrainResult {
    trainNumber: string
    departureTime: string
    classes: TrainClassResult[]
  }
  const trainResults = ref<TrainResult[] | null>(null)
  const trainLoading = ref(false)
  const trainError = ref<string | null>(null)

  // Bus search result type
  interface BusClassResult {
    className: string
    price: string
    currency: string
  }
  interface BusResult {
    busNumber: string
    departureTime: string
    classes: BusClassResult[]
  }
  const busResults = ref<BusResult[] | null>(null)
  const busLoading = ref(false)
  const busError = ref<string | null>(null)

  function validateSelection(from: string, to: string) {
    return from && to && from === to
  }

  async function search(type: string) {
    if (type === 'train') {
      if (validateSelection(trainFrom.value, trainTo.value)) {
        trainError.value =
          'Departure and destination stations must be different.'
        return
      }
      trainLoading.value = true
      trainError.value = null
      trainResults.value = null
      try {
        const res = await fetch(
          `/api/search-trains?from=${encodeURIComponent(trainFrom.value)}&to=${encodeURIComponent(trainTo.value)}&date=${encodeURIComponent(trainDate.value)}`
        )
        const data = await res.json()
        if (data.error) {
          trainError.value = data.error
        } else if (!data.results || data.results.length === 0) {
          trainResults.value = []
        } else {
          trainResults.value = data.results
        }
      } catch (err) {
        trainError.value = 'Failed to fetch train data.'
      } finally {
        trainLoading.value = false
      }
    } else if (type === 'bus') {
      if (validateSelection(busFrom.value, busTo.value)) {
        busError.value = 'Departure and destination stations must be different.'
        return
      }
      busLoading.value = true
      busError.value = null
      busResults.value = null
      try {
        const res = await fetch(
          `/api/search-buses?from=${encodeURIComponent(busFrom.value)}&to=${encodeURIComponent(busTo.value)}&date=${encodeURIComponent(busDate.value)}`
        )
        const data = await res.json()
        if (data.error) {
          busError.value = data.error
        } else if (!data.results || data.results.length === 0) {
          busResults.value = []
        } else {
          busResults.value = data.results
        }
      } catch (err) {
        busError.value = 'Failed to fetch bus data.'
      } finally {
        busLoading.value = false
      }
    }
  }

  const faqItems = [
    {
      label: 'How do I book a ticket?',
      icon: 'i-lucide-ticket',
      content:
        'Select your route, date, and transport type, then click search and follow the booking steps.'
    },
    {
      label: 'Can I cancel or reschedule?',
      icon: 'i-lucide-rotate-ccw',
      content: 'Yes, you can manage your bookings from your account dashboard.'
    },
    {
      label: 'Is my payment secure?',
      icon: 'i-lucide-shield-check',
      content:
        'All payments are processed securely with industry-standard encryption.'
    }
  ]
</script>

<!-- SEO Meta Tags -->
<script lang="ts">
  export default {
    head: {
      title: 'Book Train & Bus Tickets | Ticketly',
      meta: [
        {
          name: 'description',
          content:
            'Book train and bus tickets online. Fast, secure, and easy ticket booking for your next journey.'
        },
        {
          name: 'keywords',
          content:
            'train tickets, bus tickets, online booking, travel, ticketly'
        },
        {
          property: 'og:title',
          content: 'Book Train & Bus Tickets | Ticketly'
        },
        {
          property: 'og:description',
          content:
            'Book train and bus tickets online. Fast, secure, and easy ticket booking for your next journey.'
        }
      ]
    }
  }
</script>
