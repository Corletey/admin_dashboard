/**
 * Auth Store — manages user session state via Pinia
 */

import { defineStore } from 'pinia'
import type { AuthState, User } from '~/types'

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    isAuthenticated: false,
    token: null,
  }),

  getters: {
    isAdmin: (state) => state.user?.role === 'admin',
    userId: (state) => state.user?.id,
    userEmail: (state) => state.user?.email,
  },

  actions: {
    setUser(user: User | null) {
      this.user = user
      this.isAuthenticated = !!user
    },

    setToken(token: string | null) {
      this.token = token
      const authCookie = useCookie('auth-token', { maxAge: 60 * 60 * 24 * 7 })
      authCookie.value = token
    },

    logout() {
      this.user = null
      this.isAuthenticated = false
      this.token = null
      useCookie('auth-token').value = null
    },

    initializeAuth() {
      const token = useCookie('auth-token').value
      if (token) {
        this.token = token
        this.isAuthenticated = true
        // TODO: call /auth/profile to hydrate user object
      }
    },
  },
})
