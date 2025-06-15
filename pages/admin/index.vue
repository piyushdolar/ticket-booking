<template>
  <div class="container mx-auto px-4 py-6">
    <h1 class="mb-6 text-3xl font-bold">Admin Dashboard</h1>

    <!-- Stations List -->
    <section class="mb-10">
      <h2 class="mb-2 text-2xl font-semibold">Stations</h2>
      <div class="overflow-x-auto rounded-lg border">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-4 py-2 text-left text-sm font-semibold text-gray-700"
              >
                ID
              </th>
              <th
                class="px-4 py-2 text-left text-sm font-semibold text-gray-700"
              >
                Name
              </th>
              <th
                class="px-4 py-2 text-left text-sm font-semibold text-gray-700"
              >
                Code
              </th>
              <th
                class="px-4 py-2 text-left text-sm font-semibold text-gray-700"
              >
                Type
              </th>
              <th
                class="px-4 py-2 text-left text-sm font-semibold text-gray-700"
              >
                City
              </th>
              <th
                class="px-4 py-2 text-left text-sm font-semibold text-gray-700"
              >
                Country
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200 bg-white">
            <tr v-for="station in stations" :key="station.id">
              <td class="px-4 py-2 text-sm text-gray-700">{{ station.id }}</td>
              <td class="px-4 py-2 text-sm text-gray-700">
                {{ station.name }}
              </td>
              <td class="px-4 py-2 text-sm text-gray-700">
                {{ station.code }}
              </td>
              <td class="px-4 py-2 text-sm text-gray-700 capitalize">
                {{ station.type }}
              </td>
              <td class="px-4 py-2 text-sm text-gray-700">
                {{ station.city }}
              </td>
              <td class="px-4 py-2 text-sm text-gray-700">
                {{ station.country }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Train Routes & Classes -->
    <section class="mb-10">
      <h2 class="mb-2 text-2xl font-semibold">Train Routes</h2>
      <div v-if="trainRoutes.length" class="space-y-4">
        <div
          v-for="route in trainRoutes"
          :key="route.id"
          class="rounded-lg border bg-white dark:bg-gray-900"
        >
          <div
            class="flex flex-col justify-between bg-gray-50 px-4 py-3 md:flex-row md:items-center dark:bg-gray-800"
          >
            <div>
              <span class="font-bold text-blue-700 dark:text-teal-400">
                {{ getStationName(route.fromStationId) }}
              </span>
              <span class="mx-2 text-gray-400">→</span>
              <span class="font-bold text-blue-700 dark:text-teal-400">
                {{ getStationName(route.toStationId) }}
              </span>
            </div>
            <div class="mt-2 flex flex-wrap gap-4 md:mt-0">
              <span class="text-sm text-gray-600 dark:text-gray-300">
                Train #:
                <span class="font-semibold">{{ route.trainNumber }}</span>
              </span>
              <span class="text-sm text-gray-600 dark:text-gray-300">
                Departure:
                <span class="font-semibold">{{ route.departureTime }}</span>
              </span>
            </div>
          </div>
          <div class="px-4 py-2">
            <table class="min-w-full">
              <thead>
                <tr>
                  <th
                    class="px-2 py-1 text-left text-xs font-semibold text-gray-700"
                  >
                    Class
                  </th>
                  <th
                    class="px-2 py-1 text-left text-xs font-semibold text-gray-700"
                  >
                    Price
                  </th>
                  <th
                    class="px-2 py-1 text-left text-xs font-semibold text-gray-700"
                  >
                    Currency
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="cls in trainClassesByRoute(route.id)" :key="cls.id">
                  <td class="px-2 py-1 text-sm">{{ cls.className }}</td>
                  <td class="px-2 py-1 text-sm">{{ cls.price }}</td>
                  <td class="px-2 py-1 text-sm">{{ cls.currency }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div v-else class="text-gray-500">No train routes found.</div>
    </section>

    <!-- Bus Routes & Classes -->
    <section>
      <h2 class="mb-2 text-2xl font-semibold">Bus Routes</h2>
      <div v-if="busRoutes.length" class="space-y-4">
        <div
          v-for="route in busRoutes"
          :key="route.id"
          class="rounded-lg border bg-white dark:bg-gray-900"
        >
          <div
            class="flex flex-col justify-between bg-gray-50 px-4 py-3 md:flex-row md:items-center dark:bg-gray-800"
          >
            <div>
              <span class="font-bold text-blue-700 dark:text-teal-400">
                {{ getStationName(route.fromStationId) }}
              </span>
              <span class="mx-2 text-gray-400">→</span>
              <span class="font-bold text-blue-700 dark:text-teal-400">
                {{ getStationName(route.toStationId) }}
              </span>
            </div>
            <div class="mt-2 flex flex-wrap gap-4 md:mt-0">
              <span class="text-sm text-gray-600 dark:text-gray-300">
                Bus #:
                <span class="font-semibold">{{ route.busNumber }}</span>
              </span>
              <span class="text-sm text-gray-600 dark:text-gray-300">
                Departure:
                <span class="font-semibold">{{ route.departureTime }}</span>
              </span>
            </div>
          </div>
          <div class="px-4 py-2">
            <table class="min-w-full">
              <thead>
                <tr>
                  <th
                    class="px-2 py-1 text-left text-xs font-semibold text-gray-700"
                  >
                    Class
                  </th>
                  <th
                    class="px-2 py-1 text-left text-xs font-semibold text-gray-700"
                  >
                    Price
                  </th>
                  <th
                    class="px-2 py-1 text-left text-xs font-semibold text-gray-700"
                  >
                    Currency
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="cls in busClassesByRoute(route.id)" :key="cls.id">
                  <td class="px-2 py-1 text-sm">{{ cls.className }}</td>
                  <td class="px-2 py-1 text-sm">{{ cls.price }}</td>
                  <td class="px-2 py-1 text-sm">{{ cls.currency }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div v-else class="text-gray-500">No bus routes found.</div>
    </section>
  </div>
</template>

<script setup lang="ts">
  import { computed, onMounted } from 'vue'
  import { useAdminStore } from '~/stores/admin'

  const adminStore = useAdminStore()

  onMounted(async () => {
    await adminStore.fetchAllAdminData()
  })

  const stations = computed(() => adminStore.stations)
  const trainRoutes = computed(() => adminStore.trainRoutes)
  const trainClasses = computed(() => adminStore.trainClasses)
  const busRoutes = computed(() => adminStore.busRoutes)
  const busClasses = computed(() => adminStore.busClasses)

  function getStationName(stationId: number) {
    const station = stations.value.find((s) => s.id === stationId)
    return station ? station.name : 'Unknown'
  }

  function trainClassesByRoute(routeId: number) {
    return trainClasses.value.filter((cls) => cls.trainRouteId === routeId)
  }

  function busClassesByRoute(routeId: number) {
    return busClasses.value.filter((cls) => cls.busRouteId === routeId)
  }
</script>
