<template>
    <div class="p-6 bg-white rounded-lg shadow-md text-center">
        <h3 class="text-xl font-semibold">{{ title }}</h3>
        <p class="mt-2 text-gray-600">{{ description }}</p>
        <Button class="mt-4" :variant="'outline'" :block="false" :onClick="navigateToLink"> {{ $t('index.learnMore') }} → </Button>
    </div>
</template>

<script setup>
import Button from './Button.vue'

defineProps({
    title: String,
    description: String,
    link: String
})

const navigateToLink = () => {
    window.location.href = link
}
</script>