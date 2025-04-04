<template>
	<div class="mb-4">
		<label :for="id" class="block text-gray-700 font-semibold mb-1">{{ label }}</label>
		<input
			:id="id"
			:value="modelValue"
			@input="$emit('update:modelValue', $event.target.value)"
			:type="type"
			class="bg-gray-50 w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2"
		/>
	</div>
</template>

<script setup>
	defineProps({
		id: String,
		label: String,
		type: { type: String, default: 'text' },
		modelValue: {
			type: [String, Number],
			required: true
		}
	})
	defineEmits(['update:modelValue'])
</script>
