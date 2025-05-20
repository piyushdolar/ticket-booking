<template>
    <UCard
        class="w-full max-w-md mx-auto border-l-4 border-blue-500 dark:border-teal-400 shadow-lg bg-white dark:bg-gray-800 transition-colors duration-300 flex flex-col h-full">
        <div class="flex items-start gap-4 flex-1 min-h-0">
            <div class="flex-shrink-0 pt-1">
                <UIcon
                    :name="ticket.type === 'train' ? 'lucide:train' : 'lucide:bus'"
                    class="w-10 h-10 text-blue-500 dark:text-teal-400" />
            </div>
            <div class="flex-1 flex flex-col min-h-0">
                <div class="flex items-center gap-2 mb-1 flex-wrap">
                    <span
                        class="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">
                        {{ ticket.type }}
                    </span>
                    <span class="text-xs text-gray-400 dark:text-gray-400">{{ ticket.date }}</span>
                </div>
                <div class="font-bold text-xl text-blue-700 dark:text-teal-400 mb-1 break-words">
                    {{ ticket.from }}
                    <span class="mx-1 text-gray-400 dark:text-gray-500">→</span>
                    {{ ticket.to }}
                </div>
                <div class="flex items-center gap-2 mb-1 flex-wrap">
                    <span class="text-green-600 dark:text-green-400 font-semibold text-lg">${{ ticket.price }}</span>
                </div>
                <div class="text-xs text-gray-500 dark:text-gray-300 break-words whitespace-pre-line flex-1">
                    <span class="font-medium">Passenger:</span> {{ ticket.passenger }}
                </div>
                <div
                    v-if="ticket.description"
                    class="mt-2 text-sm text-gray-600 dark:text-gray-300 break-words whitespace-pre-line flex-1">
                    {{ ticket.description }}
                </div>
            </div>
        </div>
        <template #footer>
            <div class="flex justify-end">
                <UButton color="primary" size="sm" icon="i-lucide:eye">View Details</UButton>
            </div>
        </template>
    </UCard>
</template>

<script setup lang="ts">
    import { UIcon, UButton } from '#components'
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
