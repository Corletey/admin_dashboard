/**
 * API Endpoints
 *
 * Central registry — for backend dev endpoints,
 * added here so every composable/page references it by name.
 */

export const API = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    REFRESH: '/auth/refresh',
  },

  USERS: {
    LIST: '/users',
    DETAIL: (id: string) => `/users/${id}`,
    CREATE: '/users',
    UPDATE: (id: string) => `/users/${id}`,
    DELETE: (id: string) => `/users/${id}`,
  },

  // Will add more as the backend team provides them:
  // REPORTS: { LIST: '/reports', DETAIL: (id: string) => `/reports/${id}` },
} as const
