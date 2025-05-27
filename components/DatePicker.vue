<template>
  <UPopover>
    <UButton
      :color="buttonColor"
      :variant="buttonVariant"
      :icon="buttonIcon"
      :class="buttonClass"
    >
      {{ displayValue }}
    </UButton>
    <template #content>
      <UCalendar v-model="modelValueProxy" class="p-2" :min-value="min" />
    </template>
  </UPopover>
</template>

<script setup lang="ts">
  import type { CalendarDate } from '@internationalized/date'
  import { DateFormatter, getLocalTimeZone } from '@internationalized/date'
  import { computed, shallowRef, watch } from 'vue'

  const props = defineProps<{
    modelValue: CalendarDate | null | undefined
    locale?: string
    buttonColor?:
      | 'primary'
      | 'secondary'
      | 'success'
      | 'info'
      | 'warning'
      | 'error'
      | 'neutral'
    buttonVariant?: 'solid' | 'outline' | 'soft' | 'subtle' | 'ghost' | 'link'
    buttonIcon?: string
    buttonClass?: string
    placeholder?: string
    min?: CalendarDate
  }>()

  const emit = defineEmits(['update:modelValue'])

  const df = computed(
    () => new DateFormatter(props.locale || 'en-US', { dateStyle: 'medium' })
  )

  const modelValueProxy = shallowRef<CalendarDate | null | undefined>(
    props.modelValue
  )

  watch(
    () => props.modelValue,
    (val) => {
      modelValueProxy.value = val
    }
  )
  watch(modelValueProxy, (val) => {
    emit('update:modelValue', val)
  })

  const displayValue = computed(() =>
    modelValueProxy.value
      ? df.value.format(modelValueProxy.value.toDate(getLocalTimeZone()))
      : props.placeholder || 'Select a date'
  )
</script>
