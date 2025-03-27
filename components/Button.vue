<template>
    <button :class="[
        'px-6 py-2 rounded-md font-semibold transition-all',
        variant === 'primary' ? 'bg-blue-600 text-white hover:bg-blue-700' : '',
        variant === 'outline' ? 'border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white' : '',
        block ? 'w-full' : '',
    ]" @click="onClick">
        <slot />
    </button>
</template>

<script setup>
defineProps({
    variant: { type: String, default: 'primary' }, // 'primary' or 'outline'
    block: { type: Boolean, default: false },
    onClick: Function,
});
</script>