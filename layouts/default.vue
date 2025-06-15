<template>
  <UApp :ui="{ color: themeColor }">
    <AppHeader
      :theme-color="themeColor"
      :available-colors="availableColors"
      @login="showLogin = true"
      @register="showRegister = true"
      @color-change="setThemeColor"
    />
    <main
      :class="[
        `bg-gradient-to-br`,
        `from-${themeColor}-100`,
        `to-white`,
        'min-h-screen',
        'text-gray-900',
        'dark:from-gray-900',
        'dark:to-gray-950',
        'dark:text-gray-100',
        'transition-colors',
        'duration-300'
      ]"
    >
      <slot />
    </main>
    <AppFooter />
  </UApp>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import AppFooter from '~/components/AppFooter.vue'
  import AppHeader from '~/components/AppHeader.vue'
  import { useThemeStore } from '~/stores/theme'

  const showLogin = ref(false)
  const showRegister = ref(false)
  const themeStore = useThemeStore()
  const auth = useAuthStore()

  const themeColor = computed(() => themeStore.color)
  const availableColors = computed(() => themeStore.availableColors)
  function setThemeColor(color: string) {
    themeStore.setColor(color)
  }

  onMounted(() => {
    auth.loadUser()
  })
</script>
