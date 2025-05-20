<template>
    <div class="pb-14">
        <!-- Hero Section -->
        <section
            class="bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-950 py-10 transition-colors duration-300">
            <div class="max-w-4xl mx-auto text-center mb-8">
                <h1 class="text-4xl font-extrabold text-blue-700 dark:text-teal-400 mb-2">Book Your Next Journey</h1>
                <p class="text-lg text-gray-600 dark:text-gray-300 mb-4">
                    Fast, easy, and secure train & bus ticket booking
                </p>
                <UButton
                    color="primary"
                    size="xl"
                    class="mt-4 px-8 py-3 text-lg font-semibold shadow-lg"
                    to="#featured-tickets">
                    See Tickets
                </UButton>
            </div>
            <UTabs
                :items="[
                    { label: 'Train', icon: 'i-lucide-train', slot: 'train' },
                    { label: 'Bus', icon: 'i-lucide-bus', slot: 'bus' },
                ]"
                class="max-w-2xl mx-auto bg-white/80 dark:bg-gray-900/80 rounded-2xl shadow-lg p-2"
                tab-class="px-6 py-3 text-lg font-semibold transition-colors duration-200"
                active-tab-class="bg-blue-100 dark:bg-teal-900 text-blue-700 dark:text-teal-400 rounded-xl shadow"
                inactive-tab-class="text-gray-500 dark:text-gray-300">
                <template #train>
                    <form
                        class="dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-800"
                        @submit.prevent="search('train')">
                        <div class="flex flex-col md:flex-row gap-4">
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                                    >From (Train Station)</label
                                >
                                <USelectMenu
                                    v-model="trainFrom"
                                    :items="trainStations"
                                    placeholder="Select station"
                                    size="md"
                                    class="w-full"
                                    icon="i-lucide-map-pin" />
                            </div>
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                                    >To (Train Station)</label
                                >
                                <USelectMenu
                                    v-model="trainTo"
                                    :items="trainStations"
                                    placeholder="Select station"
                                    size="md"
                                    class="w-full"
                                    icon="i-lucide-map-pin" />
                            </div>
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                                    >Date</label
                                >
                                <UInput
                                    v-model="trainDate"
                                    type="date"
                                    size="md"
                                    class="w-full"
                                    icon="i-lucide-calendar" />
                            </div>
                        </div>
                        <div class="flex justify-center mt-6">
                            <UButton
                                type="submit"
                                color="primary"
                                size="xl"
                                icon="i-lucide-search"
                                :disabled="!trainFrom || !trainTo || !trainDate"
                                class="px-10 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform duration-200">
                                Search Train Tickets
                            </UButton>
                        </div>
                        <div class="mt-8">
                            <UCard v-if="trainLoading" class="text-center py-8"
                                ><UIcon name="i-lucide-loader" class="animate-spin size-8 mx-auto mb-2 text-primary" />
                                Loading trains...</UCard
                            >
                            <UCard v-else-if="trainError" class="text-center py-8 text-red-500">{{ trainError }}</UCard>
                            <UCard
                                v-else-if="trainResults && trainResults.length === 0"
                                class="text-center py-8 text-gray-500 dark:text-gray-400"
                                >No trains available for this route and date.</UCard
                            >
                            <div v-else-if="trainResults && trainResults.length > 0" class="space-y-4">
                                <UCard
                                    v-for="train in trainResults"
                                    :key="train.trainNumber + train.departureTime"
                                    class="border border-blue-100 dark:border-teal-900 bg-white dark:bg-gray-900 shadow-md">
                                    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                        <div class="flex items-center gap-2">
                                            <UIcon name="i-lucide-train" class="text-primary size-6" />
                                            <span class="font-bold text-lg text-blue-700 dark:text-teal-400"
                                                >Train {{ train.trainNumber }}</span
                                            >
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <UIcon name="i-lucide-clock" class="text-gray-400 size-5" />
                                            <span class="text-base">{{ train.departureTime }}</span>
                                        </div>
                                    </div>
                                    <div class="flex flex-wrap gap-3 mt-3">
                                        <div
                                            v-for="cls in train.classes"
                                            :key="cls.className"
                                            class="flex flex-col items-center bg-blue-50 dark:bg-teal-950 rounded-lg px-4 py-2 min-w-[120px]">
                                            <span class="font-semibold text-blue-700 dark:text-teal-400">{{
                                                cls.className
                                            }}</span>
                                            <span class="text-green-600 dark:text-green-400 font-bold text-lg"
                                                >${{ cls.price }}</span
                                            >
                                            <span class="text-xs text-gray-400">{{ cls.currency }}</span>
                                        </div>
                                    </div>
                                </UCard>
                            </div>
                        </div>
                    </form>
                </template>
                <template #bus>
                    <form
                        class="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-800"
                        @submit.prevent="search('bus')">
                        <div class="flex flex-col md:flex-row gap-4">
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                                    >From (Bus Station)</label
                                >
                                <USelectMenu
                                    v-model="busFrom"
                                    :items="busStations"
                                    placeholder="Select station"
                                    size="md"
                                    class="w-full"
                                    icon="i-lucide-map-pin" />
                            </div>
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                                    >To (Bus Station)</label
                                >
                                <USelectMenu
                                    v-model="busTo"
                                    :items="busStations"
                                    placeholder="Select station"
                                    size="md"
                                    class="w-full"
                                    icon="i-lucide-map-pin" />
                            </div>
                            <div class="flex-1">
                                <label class="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1"
                                    >Date</label
                                >
                                <UInput
                                    v-model="busDate"
                                    type="date"
                                    size="md"
                                    class="w-full"
                                    icon="i-lucide-calendar" />
                            </div>
                        </div>
                        <div class="flex justify-center mt-6">
                            <UButton
                                type="submit"
                                color="primary"
                                size="xl"
                                icon="i-lucide-search"
                                :disabled="!busFrom || !busTo || !busDate"
                                class="px-10 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform duration-200">
                                Search Bus Tickets
                            </UButton>
                        </div>
                    </form>
                </template>
            </UTabs>
        </section>

        <!-- Featured Tickets List -->
        <section id="featured-tickets" class="max-w-5xl mx-auto mt-10">
            <h2 class="text-2xl font-bold mb-4 text-blue-700 dark:text-teal-400">Featured Tickets</h2>
            <div class="grid gap-5 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <TicketCard
                    v-for="item in tickets"
                    :key="item.id"
                    :ticket="item"
                    class="transition-transform duration-200 hover:scale-105 shadow-lg rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800" />
            </div>
        </section>

        <!-- Testimonials Section -->
        <section class="max-w-5xl mx-auto mt-14">
            <h2 class="text-2xl font-bold mb-6 text-blue-700 dark:text-teal-400 text-center">What Our Travelers Say</h2>
            <div class="grid gap-6 md:grid-cols-3">
                <UCard
                    class="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-800 shadow-md text-center p-6">
                    <div class="flex flex-col items-center gap-2">
                        <UIcon name="i-lucide-user" class="text-blue-500 dark:text-teal-400 w-8 h-8" />
                        <div class="font-semibold text-gray-800 dark:text-gray-100">Somsanith Phommasane</div>
                        <div class="text-gray-500 dark:text-gray-300 text-sm">
                            “Super easy to book and the support was amazing!”
                        </div>
                    </div>
                </UCard>
                <UCard
                    class="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-800 shadow-md text-center p-6">
                    <div class="flex flex-col items-center gap-2">
                        <UIcon name="i-lucide-user" class="text-blue-500 dark:text-teal-400 w-8 h-8" />
                        <div class="font-semibold text-gray-800 dark:text-gray-100">Khamla Inthavong</div>
                        <div class="text-gray-500 dark:text-gray-300 text-sm">
                            “Best ticket prices and very smooth experience.”
                        </div>
                    </div>
                </UCard>
                <UCard
                    class="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-800 shadow-md text-center p-6">
                    <div class="flex flex-col items-center gap-2">
                        <UIcon name="i-lucide-user" class="text-blue-500 dark:text-teal-400 w-8 h-8" />
                        <div class="font-semibold text-gray-800 dark:text-gray-100">Noy Chanthavong</div>
                        <div class="text-gray-500 dark:text-gray-300 text-sm">
                            “I love the dark mode and how fast the site is!”
                        </div>
                    </div>
                </UCard>
            </div>
        </section>

        <!-- Info Cards & Accordions -->
        <section class="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 mt-10">
            <UCard
                class="bg-white dark:bg-gray-800 flex flex-col items-center text-center py-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <template #header>
                    <div class="flex flex-col items-center">
                        <div
                            class="flex justify-center items-center bg-green-100 dark:bg-green-900 rounded-full p-4 mb-3">
                            <UIcon name="i-lucide-shield-check" class="text-green-600 dark:text-green-400 size-10" />
                        </div>
                        <span class="font-bold text-xl text-gray-800 dark:text-gray-100">Secure Booking</span>
                    </div>
                </template>
                <p class="dark:text-gray-200 text-gray-600 text-base">
                    All transactions are encrypted and your personal data is protected with industry-leading security.
                </p>
            </UCard>
            <UCard
                class="bg-white dark:bg-gray-800 flex flex-col items-center text-center py-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <template #header>
                    <div class="flex flex-col items-center">
                        <div
                            class="flex justify-center items-center bg-blue-100 dark:bg-teal-900 rounded-full p-4 mb-3">
                            <UIcon name="lucide:clock" class="text-blue-600 dark:text-teal-400 size-10" />
                        </div>
                        <span class="font-bold text-xl text-gray-800 dark:text-gray-100">24/7 Support</span>
                    </div>
                </template>
                <p class="dark:text-gray-200 text-gray-600 text-base">
                    Our friendly support team is available around the clock to assist you at every step.
                </p>
            </UCard>
        </section>

        <!-- Newsletter Signup -->
        <section class="max-w-2xl mx-auto mt-14 mb-10">
            <UCard
                class="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-800 shadow-md flex flex-col items-center text-center p-8">
                <h3 class="text-xl font-bold mb-2 text-blue-700 dark:text-teal-400">Get Travel Deals & Updates</h3>
                <p class="text-gray-600 dark:text-gray-300 mb-4">
                    Sign up for our newsletter to receive exclusive offers and the latest news.
                </p>
                <form class="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto">
                    <UInput type="email" placeholder="Your email address" class="flex-1" size="md" />
                    <UButton color="primary" size="md" type="submit">Subscribe</UButton>
                </form>
            </UCard>
        </section>

        <section class="max-w-5xl mx-auto mt-14">
            <h2 class="text-2xl font-bold mb-4 text-blue-700 dark:text-teal-400">Frequently Asked Questions</h2>
            <UAccordion
                :items="faqItems"
                class="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800 px-2"
                :default-open="[0]"
                expand-icon="i-lucide-chevron-down" />
        </section>
    </div>
</template>

<script setup lang="ts">
    import { ref, computed, onMounted } from 'vue'
    import { storeToRefs } from 'pinia'
    import { useStationsStore } from '~/stores/stations'
    import { useTicketsStore } from '~/stores/tickets'
    import TicketCard from '~/components/TicketCard.vue'
    import { UInput, UButton, UCard, UAccordion, UIcon, UTabs } from '#components'
    import { useRouter } from 'vue-router'

    const stationsStore = useStationsStore()
    const { trainStations, busStations } = storeToRefs(stationsStore)

    const ticketsStore = useTicketsStore()
    const tickets = computed(() => ticketsStore.tickets)

    const trainFrom = ref('')
    const trainTo = ref('')
    const trainDate = ref('')
    const busFrom = ref('')
    const busTo = ref('')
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

    const router = useRouter()

    async function search(type: string) {
        if (type === 'train') {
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
        } else {
            // Example: Simulate a search and redirect to a bookingRef (replace with real logic)
            const bookingRef = 'SAMPLE456' // Replace with real bookingRef from API
            router.push(`/ticket/${bookingRef}`)
        }
    }

    const faqItems = [
        {
            label: 'How do I book a ticket?',
            icon: 'i-lucide-ticket',
            content: 'Select your route, date, and transport type, then click search and follow the booking steps.',
        },
        {
            label: 'Can I cancel or reschedule?',
            icon: 'i-lucide-rotate-ccw',
            content: 'Yes, you can manage your bookings from your account dashboard.',
        },
        {
            label: 'Is my payment secure?',
            icon: 'i-lucide-shield-check',
            content: 'All payments are processed securely with industry-standard encryption.',
        },
    ]

    onMounted(async () => {
        try {
            const res = await fetch('/api/stations')
            const data = await res.json()
            console.log(data)
        } catch (err) {
            console.error('Failed to fetch stations:', err)
        }
    })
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
                        'Book train and bus tickets online. Fast, secure, and easy ticket booking for your next journey.',
                },
                {
                    name: 'keywords',
                    content: 'train tickets, bus tickets, online booking, travel, ticketly',
                },
                { property: 'og:title', content: 'Book Train & Bus Tickets | Ticketly' },
                {
                    property: 'og:description',
                    content:
                        'Book train and bus tickets online. Fast, secure, and easy ticket booking for your next journey.',
                },
            ],
        },
    }
</script>
