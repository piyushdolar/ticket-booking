<template>
  <UCard
    class="mx-auto flex h-full w-full max-w-md flex-col border-l-4 border-blue-500 bg-white shadow-lg transition-colors duration-300 dark:border-teal-400 dark:bg-gray-800"
  >
    <div class="flex min-h-0 flex-1 items-start gap-4">
      <div class="flex-shrink-0 pt-1">
        <UIcon
          :name="ticket.type === 'train' ? 'lucide:train' : 'lucide:bus'"
          class="h-10 w-10 text-blue-500 dark:text-teal-400"
        />
      </div>
      <div class="flex min-h-0 flex-1 flex-col">
        <div class="mb-1 flex flex-wrap items-center gap-2">
          <span
            class="rounded bg-gray-100 px-2 py-0.5 text-xs font-semibold tracking-wider text-gray-500 uppercase dark:bg-gray-700 dark:text-gray-300"
          >
            {{ ticket.type }}
          </span>
          <span class="text-xs text-gray-400 dark:text-gray-400">
            {{ ticket.date }}
          </span>
        </div>
        <div
          class="mb-1 text-xl font-bold break-words text-blue-700 dark:text-teal-400"
        >
          {{ ticket.from }}
          <span class="mx-1 text-gray-400 dark:text-gray-500">→</span>
          {{ ticket.to }}
        </div>
        <div class="mb-1 flex flex-wrap items-center gap-2">
          <span
            class="text-lg font-semibold text-green-600 dark:text-green-400"
          >
            ${{ ticket.price }}
          </span>
        </div>
        <div
          class="whitespace-pre-line·break-words·text-xs flex-1 text-gray-500 dark:text-gray-300"
        >
          <span class="font-medium">Passenger:</span>
          {{ ticket.passenger }}
        </div>
        <div
          v-if="ticket.description"
          class="whitespace-pre-line·break-words·text-sm mt-2 flex-1 text-gray-600 dark:text-gray-300"
        >
          {{ ticket.description }}
        </div>
      </div>
    </div>
    <template #footer>
      <div class="flex justify-end">
        <UButton color="primary" size="sm" icon="i-lucide:eye">
          View Details
        </UButton>
      </div>
    </template>
  </UCard>
</template>

<script setup lang="ts">
  import { UButton, UIcon } from '#components'
  interface Ticket {
    id: number
    type: string
    from: string
    to: string
    date: string
    price: number
    passenger: string
    description?: string // Optional for longer text
  }
  defineProps<{ ticket: Ticket }>()
</script>

<style>
  /* Ensure all TicketCards in a flex/grid parent have equal height */
  :deep(.ticket-card-parent) {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
  }
  :deep(.ticket-card-parent) > * {
    flex: 1 1 320px;
    min-width: 0;
    display: flex;
  }
</style>
