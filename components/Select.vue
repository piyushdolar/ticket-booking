<template>
	<div class="mb-4">
		<label :for="id" class="block mb-2 text-sm font-medium text-gray-900">{{ label }}</label>
		<select
			:id="id"
			:value="modelValue"
			@input="$emit('update:modelValue', $event.target.value)"
			class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2"
		>
			<option v-for="option in options" :key="option.value" :value="option.value" :disabled="option.disabled">
				{{ option.label }}
			</option>
		</select>
	</div>
</template>

<script setup>
	defineProps({
		id: {
			type: String,
			required: true
		},
		label: {
			type: String,
			required: true
		},
		modelValue: {
			type: [String, Number],
			required: true
		},
		options: {
			type: Array,
			required: true,
			default: () => []
		}
	})
	defineEmits(['update:modelValue'])
</script>
