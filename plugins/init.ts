/**
 * App initialization plugin
 * Hydrates auth state and language from stored data on first load.
 */

export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()
  authStore.initializeAuth()

  const languageStore = useLanguageStore()
  languageStore.initializeLanguage()
})
