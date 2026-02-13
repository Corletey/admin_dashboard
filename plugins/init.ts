/**
 * App initialization plugin
 * Hydrates auth state from the stored cookie on first load.
 */

export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()
  authStore.initializeAuth()
})
