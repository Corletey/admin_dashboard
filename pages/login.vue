<template>
  <div>
    <h2 class="text-xl font-bold text-aau-navy mb-1">Welcome back</h2>
    <p class="text-gray-500 text-sm mb-6">Sign in to your account</p>

    <form @submit.prevent="handleLogin" class="space-y-4">
      <div>
        <label class="form-label">Email Address</label>
        <input
          v-model="form.email"
          type="email"
          required
          class="form-input"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label class="form-label">Password</label>
        <input
          v-model="form.password"
          type="password"
          required
          class="form-input"
          placeholder="Enter your password"
        />
      </div>

      <div v-if="error" class="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
        {{ error }}
      </div>

      <UiButton type="submit" class="w-full" :loading="loading">
        Login
      </UiButton>
    </form>

    <p class="mt-6 text-center text-sm text-gray-500">
      Don't have an account?
      <NuxtLink to="/register" class="font-medium text-aau-gold hover:underline">Register</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const { login } = useAuth()

const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref<string | null>(null)

const handleLogin = async () => {
  loading.value = true
  error.value = null

  const result = await login(form.email, form.password)

  if (result.success) {
    await navigateTo('/')
  } else {
    error.value = result.error || 'Login failed'
  }

  loading.value = false
}
</script>
