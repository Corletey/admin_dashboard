<template>
  <div class="relative" ref="containerRef">
    <!-- Trigger button -->
    <button
      class="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-600 transition-all duration-150 hover:border-aau-navy/30 hover:text-aau-navy focus:outline-none"
      :class="open && 'border-aau-navy/30 text-aau-navy'"
      @click="open = !open"
    >
      <span class="text-base leading-none">{{ current.flag }}</span>
      <span class="hidden sm:inline">{{ current.label }}</span>
      <span class="sm:hidden text-xs font-semibold">{{ current.code }}</span>
      <Icon
        name="heroicons:chevron-down"
        class="h-3.5 w-3.5 transition-transform duration-200"
        :class="open && 'rotate-180'"
      />
    </button>

    <!-- Dropdown -->
    <Transition name="lang-drop">
      <div
        v-if="open"
        class="absolute right-0 top-full z-50 mt-1.5 w-44 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg shadow-gray-200/60"
      >
        <button
          v-for="lang in languages"
          :key="lang.code"
          class="flex w-full items-center gap-3 px-3 py-2.5 text-sm transition-colors hover:bg-gray-50"
          :class="lang.code === locale ? 'text-aau-navy font-semibold bg-aau-navy/[0.04]' : 'text-gray-600'"
          @click="selectLanguage(lang)"
        >
          <span class="text-base">{{ lang.flag }}</span>
          <div class="flex-1 text-left">
            <p class="leading-none">{{ lang.label }}</p>
            <p class="text-[10px] text-gray-400 mt-0.5">{{ lang.native }}</p>
          </div>
          <Icon
            v-if="lang.code === locale"
            name="heroicons:check"
            class="h-3.5 w-3.5 text-aau-navy"
          />
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
interface Language {
  code: string
  label: string
  native: string
  flag: string
  dir: 'ltr' | 'rtl'
}

const languages: Language[] = [
  { code: 'en', label: 'English', native: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'fr', label: 'French', native: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'pt', label: 'Portuguese', native: 'Português', flag: '🇵🇹', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', native: 'العربية', flag: '🇸🇦', dir: 'rtl' },
]

const locale = useCookie('aau-locale', { default: () => 'en', maxAge: 60 * 60 * 24 * 365 })
const open = ref(false)
const containerRef = ref<HTMLElement | null>(null)

const current = computed(() => languages.find(l => l.code === locale.value) ?? languages[0])

function selectLanguage(lang: Language) {
  locale.value = lang.code
  // Update document direction for RTL support
  if (import.meta.client) {
    document.documentElement.dir = lang.dir
    document.documentElement.lang = lang.code
  }
  open.value = false
}

// Close on outside click
function handleOutside(e: MouseEvent) {
  if (containerRef.value && !containerRef.value.contains(e.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('mousedown', handleOutside))
onUnmounted(() => document.removeEventListener('mousedown', handleOutside))
</script>

<style scoped>
.lang-drop-enter-active {
  transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}
.lang-drop-leave-active {
  transition: all 0.12s cubic-bezier(0.4, 0, 1, 1);
}
.lang-drop-enter-from {
  opacity: 0;
  transform: translateY(-6px) scale(0.97);
}
.lang-drop-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
}
</style>
