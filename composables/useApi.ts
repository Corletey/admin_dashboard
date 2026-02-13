/**
 * useApi — thin wrapper around Nuxt's $fetch for one-off (non-reactive) calls.
 *
 * Use this for mutations (POST, PUT, DELETE) or when you don't need
 * the reactive loading/error state that useFetch provides.
 *
 * Usage:
 *   const api = useApi()
 *   const users = await api.get<User[]>('/users')
 *   await api.post('/users', { name: 'Ada' })
 */

export function useApi() {
  const config = useRuntimeConfig()
  const token = useCookie('auth-token')

  const headers = computed<Record<string, string>>(() => {
    const h: Record<string, string> = {}
    if (token.value) {
      h.Authorization = `Bearer ${token.value}`
    }
    return h
  })

  const baseURL = config.public.apiBaseUrl as string

  async function get<T = unknown>(endpoint: string, params?: Record<string, unknown>) {
    return $fetch<T>(endpoint, {
      baseURL,
      method: 'GET',
      params,
      headers: headers.value,
    })
  }

  async function post<T = unknown>(endpoint: string, body?: Record<string, any>) {
    return $fetch<T>(endpoint, {
      baseURL,
      method: 'POST',
      body,
      headers: headers.value,
    })
  }

  async function put<T = unknown>(endpoint: string, body?: Record<string, any>) {
    return $fetch<T>(endpoint, {
      baseURL,
      method: 'PUT',
      body,
      headers: headers.value,
    })
  }

  async function del<T = unknown>(endpoint: string) {
    return $fetch<T>(endpoint, {
      baseURL,
      method: 'DELETE',
      headers: headers.value,
    })
  }

  return { get, post, put, del }
}
