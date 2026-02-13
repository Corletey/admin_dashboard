<template>
  <div class="flex h-screen overflow-hidden bg-gray-50">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-30 flex flex-col bg-aau-navy transition-transform duration-200 lg:static lg:translate-x-0',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full',
      ]"
      class="w-64"
    >
      <!-- Logo -->
      <div class="flex h-16 items-center gap-3 px-5 border-b border-white/10">
        <div class="h-8 w-8 rounded-lg bg-aau-gold flex items-center justify-center">
          <span class="text-aau-navy font-bold text-sm">AAU</span>
        </div>
        <span class="text-white font-semibold text-lg">Admin</span>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
          :class="[
            $route.path === item.to
              ? 'bg-white/10 text-aau-gold'
              : 'text-white/70 hover:bg-white/5 hover:text-white',
          ]"
        >
          <Icon :name="item.icon" class="h-5 w-5 shrink-0" />
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- User footer -->
      <div class="border-t border-white/10 p-4">
        <div class="flex items-center gap-3">
          <div class="h-8 w-8 rounded-full bg-aau-gold/20 flex items-center justify-center">
            <span class="text-aau-gold text-xs font-bold">
              {{ user?.name?.charAt(0)?.toUpperCase() || 'U' }}
            </span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-white truncate">{{ user?.name || 'User' }}</p>
            <p class="text-xs text-white/50 truncate">{{ user?.email || '' }}</p>
          </div>
        </div>
      </div>
    </aside>

    <!-- Sidebar overlay (mobile) -->
    <div
      v-if="sidebarOpen"
      class="fixed inset-0 z-20 bg-black/50 lg:hidden"
      @click="sidebarOpen = false"
    />

    <!-- Main area -->
    <div class="flex flex-1 flex-col overflow-hidden">
      <!-- Top bar -->
      <header class="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 lg:px-8">
        <!-- Mobile menu button -->
        <button
          class="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          @click="sidebarOpen = !sidebarOpen"
        >
          <Icon name="heroicons:bars-3" class="h-5 w-5" />
        </button>

        <div class="flex-1" />

        <!-- Right side actions -->
        <div class="flex items-center gap-4">
          <!-- Language Selector -->
          <LanguageSelector />

          <button
            class="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            title="Notifications"
          >
            <Icon name="heroicons:bell" class="h-5 w-5" />
          </button>
          <button
            class="rounded-lg px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 transition"
            @click="handleLogout"
          >
            Logout
          </button>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 overflow-y-auto p-4 lg:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SidebarItem } from '~/types'

const { user, logout } = useAuth()
const sidebarOpen = ref(false)

const navItems: SidebarItem[] = [
  { label: 'Dashboard', icon: 'heroicons:home', to: '/' },
  { label: 'Users', icon: 'heroicons:users', to: '/users' },
  { label: 'Reports', icon: 'heroicons:chart-bar', to: '/reports' },
  { label: 'Settings', icon: 'heroicons:cog-6-tooth', to: '/settings' },
]

const handleLogout = async () => {
  await logout()
}
</script>
