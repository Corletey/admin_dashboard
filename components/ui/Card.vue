<template>
  <div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
    <div v-if="title" class="mb-4 flex items-center justify-between">
      <h3 class="text-base font-semibold text-aau-navy">{{ title }}</h3>
      <slot name="action" />
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>
