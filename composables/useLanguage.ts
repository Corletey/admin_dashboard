/**
 * useLanguage Composable
 * Provides language switching functionality
 */

import { LANGUAGES, type LanguageCode } from '~/constants/languages'

export function useLanguage() {
  const languageStore = useLanguageStore()

  // Get current language
  const current = computed(() => languageStore.current)

  // Get language direction (ltr/rtl)
  const direction = computed(() => languageStore.direction)

  // Check if current language is Arabic
  const isArabic = computed(() => languageStore.isArabic)

  /**
   * Switch to a different language
   */
  const switchLanguage = (lang: LanguageCode) => {
    languageStore.setLanguage(lang)
  }

  /**
   * Get all available languages
   */
  const availableLanguages = computed(() => LANGUAGES)

  /**
   * Get current language info
   */
  const currentLanguageInfo = computed(() => {
    return LANGUAGES.find(l => l.code === current.value) || LANGUAGES[0]
  })

  return {
    current,
    direction,
    isArabic,
    switchLanguage,
    availableLanguages,
    currentLanguageInfo
  }
}
