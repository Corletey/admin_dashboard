/**
 * API Configuration
 * Static config only — NO composable calls at module top level.
 * For the runtime base URL, use useRuntimeConfig() inside setup/composables.
 */

export const API_CONFIG = {
  timeout: 30000,
  retryAttempts: 3,
  retryDelay: 1000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
} as const

export type ApiConfig = typeof API_CONFIG
