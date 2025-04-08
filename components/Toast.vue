<template>
    <div class="fixed top-4 right-4 space-y-2 z-50">
        <div v-for="toast in toasts" :key="toast.id" class="px-4 py-2 rounded shadow-lg text-white text-sm flex items-center justify-between gap-2"
            :class="toast.type === 'error' ? 'bg-red-500' : toast.type === 'success' ? 'bg-green-500' : 'bg-gray-700'"
            :ref="el => toastRefs.set(toast.id, el)">
            <span>{{ toast.message }}</span>
            <button @click.stop="handleClose(toast.id)">×</button>
        </div>
    </div>
</template>

<script setup>
import { onMounted, watch, nextTick } from 'vue'
import { useToastStore } from '@/stores/toast'
import anime from 'animejs'

const toast = useToastStore()
const toasts = computed(() => toast.toasts)
const removeToast = toast.removeToast

// To keep track of each toast DOM element
const toastRefs = new Map()

// Animate when new toast is added
watch(toasts, async (newToasts, oldToasts) => {
    const added = newToasts.filter(t => !oldToasts.find(o => o.id === t.id))

    await nextTick()
    for (const toast of added) {
        const el = toastRefs.get(toast.id)
        if (el) {
            anime({
                targets: el,
                translateX: [100, 0],
                opacity: [0, 1],
                duration: 500,
                easing: 'easeOutQuad'
            })
        }
    }
})

// Handle manual close with exit animation
const handleClose = (id) => {
    const el = toastRefs.get(id)
    if (el) {
        anime({
            targets: el,
            translateX: [0, 100],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInQuad',
            complete: () => {
                removeToast(id)
                toastRefs.delete(id)
            }
        })
    } else {
        removeToast(id)
    }
}
</script>