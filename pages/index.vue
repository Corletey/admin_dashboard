<template>
  <div class="space-y-6">
    <!-- Welcome banner -->
    <div class="rounded-xl bg-aau-navy p-6 text-white">
      <h1 class="text-2xl font-bold">Welcome back{{ user?.name ? `, ${user.name}` : '' }}</h1>
      <p class="mt-1 text-white/50 text-sm">
        {{ new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}
      </p>
    </div>

    <!-- Stats grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <UiCard v-for="stat in stats" :key="stat.label">
        <div class="flex items-start justify-between">
          <div>
            <p class="text-sm text-gray-500">{{ stat.label }}</p>
            <p class="mt-1 text-2xl font-bold" :class="stat.color">{{ stat.value }}</p>
          </div>
          <div class="rounded-lg p-2" :class="stat.iconBg">
            <Icon :name="stat.icon" class="h-5 w-5" :class="stat.iconColor" />
          </div>
        </div>
        <p class="mt-2 text-xs text-gray-400">{{ stat.sub }}</p>
      </UiCard>
    </div>

    <!-- Two-column layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Recent activity -->
      <UiCard title="Recent Activity" class="lg:col-span-2">
        <div class="divide-y divide-gray-100">
          <div
            v-for="(item, i) in activity"
            :key="i"
            class="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div class="mt-0.5 rounded-full p-1.5" :class="item.dotBg">
              <Icon :name="item.icon" class="h-3.5 w-3.5" :class="item.dotColor" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-gray-700">{{ item.text }}</p>
              <p class="text-xs text-gray-400 mt-0.5">{{ item.time }}</p>
            </div>
          </div>
        </div>
      </UiCard>

      <!-- Quick actions -->
      <UiCard title="Quick Actions">
        <div class="space-y-2">
          <NuxtLink
            v-for="action in quickActions"
            :key="action.to"
            :to="action.to"
            class="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:border-aau-navy/30 hover:bg-aau-navy/[0.02] transition-colors"
          >
            <Icon :name="action.icon" class="h-5 w-5 text-aau-navy" />
            {{ action.label }}
            <Icon name="heroicons:chevron-right" class="h-4 w-4 text-gray-400 ml-auto" />
          </NuxtLink>
        </div>
      </UiCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { user } = useAuth()

const stats = [
  { label: 'Total Users', value: '--', color: 'text-aau-navy', icon: 'heroicons:users', iconBg: 'bg-aau-navy/10', iconColor: 'text-aau-navy', sub: 'From API' },
  { label: 'Active Sessions', value: '--', color: 'text-aau-blue', icon: 'heroicons:signal', iconBg: 'bg-aau-blue/10', iconColor: 'text-aau-blue', sub: 'Real-time' },
  { label: 'Pending Tasks', value: '--', color: 'text-aau-gold-dark', icon: 'heroicons:clipboard-document-list', iconBg: 'bg-aau-gold/10', iconColor: 'text-aau-gold-dark', sub: 'Needs attention' },
  { label: 'Reports', value: '--', color: 'text-green-600', icon: 'heroicons:document-chart-bar', iconBg: 'bg-green-50', iconColor: 'text-green-600', sub: 'This month' },
]

const activity = [
  { text: 'Dashboard ready — connect your backend API to populate data.', time: 'Just now', icon: 'heroicons:rocket-launch', dotBg: 'bg-aau-blue/10', dotColor: 'text-aau-blue' },
  { text: 'Auth system configured with login, register & password reset.', time: 'Setup', icon: 'heroicons:shield-check', dotBg: 'bg-green-50', dotColor: 'text-green-600' },
  { text: 'UI components ready — Button, Card, Input, Modal, Badge.', time: 'Setup', icon: 'heroicons:squares-2x2', dotBg: 'bg-aau-gold/10', dotColor: 'text-aau-gold-dark' },
]

const quickActions = [
  { label: 'Manage Users', icon: 'heroicons:users', to: '/users' },
  { label: 'View Reports', icon: 'heroicons:chart-bar', to: '/reports' },
  { label: 'Settings', icon: 'heroicons:cog-6-tooth', to: '/settings' },
]
</script>
