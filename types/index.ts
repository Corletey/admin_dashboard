/**
 * Global Type Definitions
 */

// ── API ─────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
  statusCode: number
}

export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
  pages: number
}

// ── Auth ────────────────────────────────────────────
export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'user' | 'moderator' //edit later (confirm)
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  token: string | null
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  user: User
  token: string
}

// ── UI ──────────────────────────────────────────────
export interface SidebarItem {
  label: string
  icon: string
  to: string
  children?: SidebarItem[]
}

export interface BreadcrumbItem {
  label: string
  to?: string
}

export interface TableColumn {
  key: string
  label: string
  sortable?: boolean
  width?: string
}
