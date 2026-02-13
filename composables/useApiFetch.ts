/**
 * useApiFetch — wraps Nuxt's built-in useFetch with:
 *  - automatic base URL from runtimeConfig
 *  - automatic Bearer token injection
 *
 * Usage in pages/components:
 *   const { data, pending, error, refresh } = useApiFetch('/users')
 *   const { data } = useApiFetch('/users', { method: 'POST', body: { name: 'Ada' } })
 */

import type { UseFetchOptions } from 'nuxt/app'

export function useApiFetch<T = unknown>(
  endpoint: string | Ref<string> | ComputedRef<string>,
  opts: UseFetchOptions<T> = {},
) {
  const config = useRuntimeConfig()
  const token = useCookie('auth-token')

  return useFetch<T>(endpoint, {
    baseURL: config.public.apiBaseUrl as string,

    onRequest({ options }) {
      // Inject auth header on every request
      const headers = new Headers(options.headers as HeadersInit | undefined)
      if (token.value) {
        headers.set('Authorization', `Bearer ${token.value}`)
      }
      options.headers = headers
    },

    onResponseError({ response }) {
      // If the API returns 401, clear auth and redirect to login
      if (response.status === 401) {
        token.value = null
        navigateTo('/login')
      }
    },

    ...opts,
  })
}
