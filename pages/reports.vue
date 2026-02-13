<template>
  <div class="space-y-6">
    <!-- Page header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-aau-navy">Reports</h1>
        <p class="mt-1 text-sm text-gray-500">View analytics and generate reports</p>
      </div>
      <div class="flex gap-2">
        <select
          v-model="period"
          class="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-aau-blue focus:ring-1 focus:ring-aau-blue/30"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="1y">Last year</option>
        </select>
        <UiButton variant="ghost">
          <Icon name="heroicons:arrow-down-tray" class="h-4 w-4" />
          Export
        </UiButton>
      </div>
    </div>

    <!-- Summary cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <UiCard v-for="metric in summaryMetrics" :key="metric.label">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-500">{{ metric.label }}</p>
            <p class="mt-1 text-2xl font-bold" :class="metric.color">{{ metric.value }}</p>
          </div>
          <div class="rounded-lg p-2" :class="metric.iconBg">
            <Icon :name="metric.icon" class="h-5 w-5" :class="metric.iconColor" />
          </div>
        </div>
        <div class="mt-2 flex items-center gap-1">
          <Icon
            :name="metric.trend > 0 ? 'heroicons:arrow-trending-up' : 'heroicons:arrow-trending-down'"
            class="h-3.5 w-3.5"
            :class="metric.trend > 0 ? 'text-green-500' : 'text-red-500'"
          />
          <span class="text-xs font-medium" :class="metric.trend > 0 ? 'text-green-600' : 'text-red-600'">
            {{ Math.abs(metric.trend) }}%
          </span>
          <span class="text-xs text-gray-400">vs last period</span>
        </div>
      </UiCard>
    </div>

    <!-- Charts row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Activity chart placeholder -->
      <UiCard title="User Activity">
        <template #action>
          <UiBadge color="navy">{{ period }}</UiBadge>
        </template>
        <div class="mt-2">
          <!-- Bar chart visualization -->
          <div class="flex items-end gap-1.5 h-48">
            <div
              v-for="(bar, i) in activityBars"
              :key="i"
              class="flex-1 rounded-t-md bg-aau-navy/80 hover:bg-aau-navy transition-all duration-200 cursor-pointer relative group"
              :style="{ height: bar.height + '%' }"
            >
              <div class="absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-aau-navy px-1.5 py-0.5 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {{ bar.value }}
              </div>
            </div>
          </div>
          <div class="flex gap-1.5 mt-2">
            <span
              v-for="(bar, i) in activityBars"
              :key="i"
              class="flex-1 text-center text-[10px] text-gray-400"
            >
              {{ bar.label }}
            </span>
          </div>
        </div>
      </UiCard>

      <!-- Distribution chart placeholder -->
      <UiCard title="User Distribution">
        <template #action>
          <UiBadge color="gold">By Role</UiBadge>
        </template>
        <div class="mt-4 space-y-4">
          <div v-for="segment in distribution" :key="segment.label" class="space-y-1.5">
            <div class="flex items-center justify-between text-sm">
              <div class="flex items-center gap-2">
                <span class="h-2.5 w-2.5 rounded-full" :class="segment.dotColor" />
                <span class="text-gray-700 font-medium">{{ segment.label }}</span>
              </div>
              <span class="text-gray-500">{{ segment.count }} <span class="text-gray-400">({{ segment.percent }}%)</span></span>
            </div>
            <div class="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                :class="segment.barColor"
                :style="{ width: segment.percent + '%' }"
              />
            </div>
          </div>
        </div>
      </UiCard>
    </div>

    <!-- Recent reports table -->
    <UiCard title="Generated Reports">
      <template #action>
        <UiButton size="sm" variant="ghost">
          <Icon name="heroicons:plus" class="h-3.5 w-3.5" />
          New Report
        </UiButton>
      </template>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Report</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden sm:table-cell">Type</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden md:table-cell">Generated</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="report in reports" :key="report.id" class="group hover:bg-gray-50/50 transition-colors">
              <td class="py-3.5">
                <div class="flex items-center gap-3">
                  <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" :class="report.iconBg">
                    <Icon :name="report.icon" class="h-4 w-4" :class="report.iconColor" />
                  </div>
                  <span class="text-sm font-medium text-gray-900">{{ report.name }}</span>
                </div>
              </td>
              <td class="py-3.5 hidden sm:table-cell">
                <span class="text-sm text-gray-500">{{ report.type }}</span>
              </td>
              <td class="py-3.5 hidden md:table-cell">
                <span class="text-sm text-gray-500">{{ report.date }}</span>
              </td>
              <td class="py-3.5">
                <UiBadge :color="report.status === 'Ready' ? 'green' : report.status === 'Processing' ? 'gold' : 'gray'">
                  {{ report.status }}
                </UiBadge>
              </td>
              <td class="py-3.5 text-right">
                <button
                  v-if="report.status === 'Ready'"
                  class="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-aau-navy transition-colors"
                  title="Download"
                >
                  <Icon name="heroicons:arrow-down-tray" class="h-4 w-4" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-if="reports.length === 0" class="py-12 text-center">
          <Icon name="heroicons:document-chart-bar" class="mx-auto h-10 w-10 text-gray-300" />
          <p class="mt-3 text-sm font-medium text-gray-500">No reports yet</p>
          <p class="mt-1 text-xs text-gray-400">Generate your first report to get started</p>
        </div>
      </div>
    </UiCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const period = ref('30d')

// ── Summary metrics (mock) ─────────────────────────
const summaryMetrics = [
  { label: 'Total Logins', value: '2,847', color: 'text-aau-navy', icon: 'heroicons:arrow-right-on-rectangle', iconBg: 'bg-aau-navy/10', iconColor: 'text-aau-navy', trend: 12.5 },
  { label: 'New Signups', value: '384', color: 'text-aau-blue', icon: 'heroicons:user-plus', iconBg: 'bg-aau-blue/10', iconColor: 'text-aau-blue', trend: 8.2 },
  { label: 'Active Users', value: '1,204', color: 'text-green-600', icon: 'heroicons:users', iconBg: 'bg-green-50', iconColor: 'text-green-600', trend: 3.1 },
  { label: 'Bounce Rate', value: '24%', color: 'text-aau-gold-dark', icon: 'heroicons:arrow-uturn-left', iconBg: 'bg-aau-gold/10', iconColor: 'text-aau-gold-dark', trend: -2.4 },
]

// ── Activity bar chart (mock) ──────────────────────
const activityBars = [
  { label: 'Mon', value: 145, height: 58 },
  { label: 'Tue', value: 230, height: 92 },
  { label: 'Wed', value: 198, height: 79 },
  { label: 'Thu', value: 250, height: 100 },
  { label: 'Fri', value: 210, height: 84 },
  { label: 'Sat', value: 80, height: 32 },
  { label: 'Sun', value: 65, height: 26 },
]

// ── Distribution (mock) ────────────────────────────
const distribution = [
  { label: 'Admin', count: 12, percent: 8, dotColor: 'bg-aau-navy', barColor: 'bg-aau-navy' },
  { label: 'Moderator', count: 34, percent: 22, dotColor: 'bg-aau-gold', barColor: 'bg-aau-gold' },
  { label: 'User', count: 108, percent: 70, dotColor: 'bg-aau-blue', barColor: 'bg-aau-blue' },
]

// ── Reports table (mock) ───────────────────────────
const reports = [
  { id: '1', name: 'Monthly User Activity', type: 'Analytics', date: 'Feb 10, 2026', status: 'Ready', icon: 'heroicons:chart-bar', iconBg: 'bg-aau-navy/10', iconColor: 'text-aau-navy' },
  { id: '2', name: 'New Registrations Q1', type: 'Summary', date: 'Feb 8, 2026', status: 'Ready', icon: 'heroicons:user-group', iconBg: 'bg-aau-blue/10', iconColor: 'text-aau-blue' },
  { id: '3', name: 'System Health Check', type: 'Technical', date: 'Feb 13, 2026', status: 'Processing', icon: 'heroicons:server-stack', iconBg: 'bg-aau-gold/10', iconColor: 'text-aau-gold-dark' },
  { id: '4', name: 'Annual Compliance Report', type: 'Compliance', date: 'Jan 31, 2026', status: 'Ready', icon: 'heroicons:shield-check', iconBg: 'bg-green-50', iconColor: 'text-green-600' },
]
</script>
