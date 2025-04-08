// stores/toast.ts
import { defineStore } from 'pinia'

interface Toast {
	id: number
	message: string
	type: 'info' | 'success' | 'error'
}

export const useToastStore = defineStore('toast', () => {
	const toasts = ref<Toast[]>([])

	const info = (message: string, duration = 3000) => {
		const id = Date.now() + Math.random() // unique ID
		const toast: Toast = { id, message, type: 'info' }

		toasts.value.push(toast)

		setTimeout(() => {
			removeToast(id)
		}, duration)
	}

	const success = (message: string, duration = 3000) => {
		const id = Date.now() + Math.random() // unique ID
		const toast: Toast = { id, message, type: 'success' }

		toasts.value.push(toast)

		setTimeout(() => {
			removeToast(id)
		}, duration)
	}

	const error = (message: string, duration = 5000) => {
		const id = Date.now() + Math.random() // unique ID
		const toast: Toast = { id, message, type: 'error' }

		toasts.value.push(toast)

		setTimeout(() => {
			removeToast(id)
		}, duration)
	}

	const removeToast = (id: number) => {
		toasts.value = toasts.value.filter(t => t.id !== id)
	}

	return {
		toasts,
		info,
		success,
		error,
		removeToast
	}
})
