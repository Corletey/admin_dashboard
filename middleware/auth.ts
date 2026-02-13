/**
 * Auth middleware — protects routes that require login.
 * Apply per-page: definePageMeta({ middleware: 'auth' })
 */

export default defineNuxtRouteMiddleware(() => {
  const authStore = useAuthStore()

  if (!authStore.isAuthenticated) {
    return navigateTo('/login')
  }
})
