<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-aau-navy">Welcome back</h2>
      <p class="mt-1 text-gray-400 text-sm">Sign in to your admin account</p>
    </div>

    <!-- Form -->
    <form
      ref="formRef"
      class="space-y-5"
      @submit.prevent="handleLogin"
    >
      <!-- Email -->
      <div class="float-group">
        <input
          id="email"
          v-model="form.email"
          type="email"
          required
          autocomplete="email"
          placeholder=" "
          class="float-input peer"
          :class="{ 'has-error': error }"
        />
        <label for="email" class="float-label">Email address</label>
      </div>

      <!-- Password -->
      <div class="float-group">
        <input
          id="password"
          v-model="form.password"
          :type="showPassword ? 'text' : 'password'"
          required
          autocomplete="current-password"
          placeholder=" "
          class="float-input peer pr-11"
          :class="{ 'has-error': error }"
        />
        <label for="password" class="float-label">Password</label>

        <!-- Toggle visibility -->
        <button
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-aau-navy transition-colors"
          tabindex="-1"
          @click="showPassword = !showPassword"
        >
          <Icon
            :name="showPassword ? 'heroicons:eye-slash' : 'heroicons:eye'"
            class="h-5 w-5"
          />
        </button>
      </div>

      <!-- Remember me + Forgot -->
      <div class="flex items-center justify-between">
        <label class="flex items-center gap-2 cursor-pointer select-none">
          <input
            v-model="rememberMe"
            type="checkbox"
            class="h-4 w-4 rounded border-gray-300 text-aau-navy focus:ring-aau-blue/30 transition"
          />
          <span class="text-sm text-gray-500">Remember me</span>
        </label>

        <NuxtLink
          to="/forgot-password"
          class="text-sm font-medium text-aau-blue hover:text-aau-navy transition-colors"
        >
          Forgot password?
        </NuxtLink>
      </div>

      <!-- Error message -->
      <Transition name="error">
        <div
          v-if="error"
          class="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600"
        >
          <Icon name="heroicons:exclamation-circle" class="h-4 w-4 shrink-0" />
          {{ error }}
        </div>
      </Transition>

      <!-- Submit -->
      <button
        type="submit"
        :disabled="loading"
        class="group relative w-full flex items-center justify-center gap-2 rounded-lg bg-aau-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-aau-navy-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-aau-navy/40 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon
          v-if="loading"
          name="heroicons:arrow-path"
          class="h-4 w-4 animate-spin"
        />
        <span>{{ loading ? 'Signing in...' : 'Sign In' }}</span>
        <Icon
          v-if="!loading"
          name="heroicons:arrow-right"
          class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </button>
    </form>

    <!-- Divider -->
    <div class="mt-8 flex items-center gap-3">
      <div class="h-px flex-1 bg-gray-200" />
      <span class="text-xs text-gray-400 uppercase tracking-wider">or</span>
      <div class="h-px flex-1 bg-gray-200" />
    </div>

    <!-- Register link -->
    <p class="mt-6 text-center text-sm text-gray-500">
      Don't have an account?
      <NuxtLink
        to="/register"
        class="font-semibold text-aau-gold hover:text-aau-gold-dark transition-colors"
      >
        Request access
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const { login } = useAuth()

const formRef = ref<HTMLFormElement | null>(null)
const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref<string | null>(null)
const showPassword = ref(false)
const rememberMe = ref(false)

const handleLogin = async () => {
  loading.value = true
  error.value = null

  const result = await login(form.email, form.password)

  if (result.success) {
    await navigateTo('/')
  } else {
    error.value = result.error || 'Invalid email or password'

    // Trigger shake animation
    formRef.value?.classList.add('anim-shake')
    setTimeout(() => {
      formRef.value?.classList.remove('anim-shake')
    }, 400)
  }

  loading.value = false
}
</script>

<style scoped>
/* Error message transition */
.error-enter-active {
  transition: all 0.25s ease-out;
}
.error-leave-active {
  transition: all 0.15s ease-in;
}
.error-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.error-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
