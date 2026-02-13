/**
 * URL helpers for API requests.
 * The actual HTTP layer uses Nuxt's built-in $fetch — see composables/useApiFetch.ts
 */

export function buildQueryString(params: Record<string, unknown>): string {
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      query.append(key, String(value))
    }
  })

  return query.toString()
}

export function buildUrl(endpoint: string, params?: Record<string, unknown>): string {
  if (!params || Object.keys(params).length === 0) {
    return endpoint
  }
  return `${endpoint}?${buildQueryString(params)}`
}
