<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
const layout = "default";

onMounted(() => {
    auth.checkAuth()

})
</script>

<template>
    <NuxtLayout :name="layout">
        <NuxtPage />
        <client-only fallback-tag="span" fallback="Loading...">
            <Toast />
        </client-only>
    </NuxtLayout>
</template>