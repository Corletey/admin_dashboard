<template>
  <span
    class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
    :class="colorClasses"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  color?: 'navy' | 'gold' | 'green' | 'red' | 'gray'
}>()

const colorClasses = computed(() => {
  const map = {
    navy: 'bg-aau-navy/10 text-aau-navy',
    gold: 'bg-aau-gold/10 text-aau-gold-dark',
    green: 'bg-green-100 text-green-700',
    red: 'bg-red-100 text-red-700',
    gray: 'bg-gray-100 text-gray-600',
  }
  return map[props.color || 'gray']
})
</script>
