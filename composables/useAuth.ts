/**
 * useAuth — authentication composable
 *
 * Usage:
 *   const { user, isAuthenticated, login, logout } = useAuth()
 */

import { API } from '~/constants/api'
import type { AuthResponse } from '~/types'

export function useAuth() {
  const authStore = useAuthStore()
  const api = useApi()

  const login = async (email: string, password: string) => {
    try {
      const data = await api.post<AuthResponse>(API.AUTH.LOGIN, { email, password })
      authStore.setUser(data.user)
      authStore.setToken(data.token)
      return { success: true as const }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed'
      return { success: false as const, error: message }
    }
  }

  const register = async (email: string, password: string, name: string) => {
    try {
      const data = await api.post<AuthResponse>(API.AUTH.REGISTER, { email, password, name })
      authStore.setUser(data.user)
      authStore.setToken(data.token)
      return { success: true as const }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Registration failed'
      return { success: false as const, error: message }
    }
  }

  const logout = async () => {
    authStore.logout()
    await navigateTo('/login')
  }

  return {
    login,
    register,
    logout,
    user: computed(() => authStore.user),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    isAdmin: computed(() => authStore.isAdmin),
  }
}
