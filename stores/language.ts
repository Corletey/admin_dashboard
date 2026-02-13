/**
 * Language Store
 * Manages application language state globally
 */

export const useLanguageStore = defineStore('language', {
  state: () => ({
    current: 'en' as 'en' | 'ar' | 'fr' | 'pt',
    direction: 'ltr' as 'ltr' | 'rtl'
  }),

  getters: {
    isArabic: (state) => state.current === 'ar',
    isRTL: (state) => state.current === 'ar'
  },

  actions: {
    setLanguage(lang: 'en' | 'ar' | 'fr' | 'pt') {
      this.current = lang
      this.direction = lang === 'ar' ? 'rtl' : 'ltr'

      // Update HTML document direction and lang
      if (process.client) {
        document.documentElement.lang = lang
        document.documentElement.dir = this.direction
      }

      // Store in localStorage for persistence
      if (process.client) {
        localStorage.setItem('language', lang)
      }
    },

    initializeLanguage() {
      if (process.client) {
        const saved = localStorage.getItem('language')
        if (saved && ['en', 'ar', 'fr', 'pt'].includes(saved)) {
          this.setLanguage(saved as 'en' | 'ar' | 'fr' | 'pt')
        }
      }
    }
  }
})
