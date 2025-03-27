<template>
    <div class="p-6 bg-white rounded-lg shadow-md text-center">
        <h3 class="text-xl font-semibold">{{ title }}</h3>
        <p class="mt-2 text-gray-600">{{ description }}</p>
        <NuxtLink :to="link" class="text-blue-600 mt-3 inline-block hover:underline">Learn More →</NuxtLink>
    </div>
</template>

<script setup>
defineProps({
    title: String,
    description: String,
    link: String,
});
</script>