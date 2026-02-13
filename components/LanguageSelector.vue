/**
 * Language Selector Dropdown Component
 * Sleek dropdown for switching between languages
 */

<template>
  <div class="relative inline-block">
    <!-- Trigger Button -->
    <button
      @click="isOpen = !isOpen"
      class="group flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200"
      :class="[
        isOpen
          ? 'bg-aau-gold text-aau-navy shadow-lg'
          : 'bg-white text-aau-navy hover:bg-gray-100 border border-gray-200'
      ]"
      aria-label="Select language"
      aria-haspopup="true"
      :aria-expanded="isOpen"
    >
      <!-- Flag Icon -->
      <span class="text-lg">{{ currentLanguageInfo.flag }}</span>

      <!-- Language Code -->
      <span class="font-semibold uppercase text-sm">{{ current }}</span>

      <!-- Chevron Icon -->
      <svg
        class="w-4 h-4 transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </button>

    <!-- Dropdown Menu -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 scale-95 -translate-y-2"
      enter-to-class="opacity-100 scale-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 scale-100 translate-y-0"
      leave-to-class="opacity-0 scale-95 -translate-y-2"
    >
      <div
        v-show="isOpen"
        class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden z-50"
        @click.stop
      >
        <!-- Language Options -->
        <div class="py-2">
          <button
            v-for="lang in availableLanguages"
            :key="lang.code"
            @click="selectLanguage(lang.code)"
            class="w-full px-4 py-3 text-left transition-all duration-150 flex items-center gap-3 group"
            :class="[
              current === lang.code
                ? 'bg-aau-gold text-aau-navy font-semibold'
                : 'text-gray-700 hover:bg-gray-50 group-hover:text-aau-navy'
            ]"
          >
            <span class="text-lg">{{ lang.flag }}</span>
            <div class="flex-1">
              <div class="font-medium text-sm">{{ lang.name }}</div>
              <div class="text-xs opacity-75">{{ lang.nativeName }}</div>
            </div>
            <!-- Checkmark for active language -->
            <svg
              v-if="current === lang.code"
              class="w-4 h-4 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </Transition>

    <!-- Backdrop (closes dropdown when clicking outside) -->
    <div
      v-if="isOpen"
      class="fixed inset-0 z-40"
      @click="isOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import type { LanguageCode } from '~/constants/languages'

const isOpen = ref(false)
const { current, availableLanguages, switchLanguage, currentLanguageInfo } = useLanguage()

const selectLanguage = (lang: LanguageCode) => {
  switchLanguage(lang)
  isOpen.value = false
}
</script>

<style scoped>
/* Smooth transitions for dropdown animation */
</style>
