<template>
    <NuxtLink :class="[
        'flex items-center justify-center px-6 py-2 rounded-md font-semibold transition-all cursor-pointer',
        variant === 'primary' ? 'bg-blue-600 text-white hover:bg-blue-700' : '',
        variant === 'outline' ? 'border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white' : '',
        variant === 'danger' ? 'bg-red-600 text-white hover:bg-red-700' : '',
        block ? 'w-full' : ''
    ]" :to="to">
        <slot />
    </NuxtLink>
</template>

<script setup>
defineProps({
    variant: { type: String, default: 'primary' }, // 'primary', 'outline', or 'danger'
    block: { type: Boolean, default: false },
    to: { type: String, default: '' } // URL to navigate to
})
</script>