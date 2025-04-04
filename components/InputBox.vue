<template>
    <div>
        <label :for="id" class="block text-left text-gray-700 font-bold mb-2">{{ label }}</label>
        <component :is="type === 'textarea' ? 'textarea' : 'input'" :id="id" :type="type !== 'textarea' ? type : undefined" :placeholder="placeholder"
            :rows="type === 'textarea' ? rows : undefined" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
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
    placeholder: {
        type: String,
        required: false,
        default: ''
    },
    type: {
        type: String,
        required: false,
        default: 'text'
    },
    rows: {
        type: Number,
        required: false,
        default: 5
    },
    modelValue: {
        type: [String, Number],
        required: false,
        default: ''
    }
});
</script>