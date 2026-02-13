/**
 * Guest middleware — redirects logged-in users away from auth pages.
 * Apply per-page: definePageMeta({ middleware: 'guest' })
 */

export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()

  if (authStore.isAuthenticated) {
    return navigateTo('/')
  }
})
