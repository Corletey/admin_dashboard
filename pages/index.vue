<template>
  <div class="space-y-6">
    <!-- Welcome banner -->
    <div class="rounded-xl bg-gradient-to-r from-aau-navy to-aau-navy-light p-6 text-white">
      <h1 class="text-2xl font-bold">Welcome back{{ user?.name ? `, ${user.name}` : '' }}</h1>
      <p class="mt-1 text-aau-gold/80 text-sm">
        {{ new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}
      </p>
    </div>

    <!-- Stats grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <UiCard>
        <p class="text-sm text-gray-500">Total Users</p>
        <p class="mt-1 text-3xl font-bold text-aau-navy">--</p>
      </UiCard>
      <UiCard>
        <p class="text-sm text-gray-500">Active Sessions</p>
        <p class="mt-1 text-3xl font-bold text-aau-gold">--</p>
      </UiCard>
      <UiCard>
        <p class="text-sm text-gray-500">Pending Tasks</p>
        <p class="mt-1 text-3xl font-bold text-blue-600">--</p>
      </UiCard>
    </div>

    <!-- Quick actions -->
    <UiCard title="Quick Actions">
      <div class="flex gap-3 flex-wrap">
        <UiButton>Add User</UiButton>
        <UiButton variant="secondary">View Reports</UiButton>
      </div>
    </UiCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { user } = useAuth()
</script>
