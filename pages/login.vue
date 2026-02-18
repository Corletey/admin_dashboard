<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-aau-navy">Welcome back</h2>
      <p class="mt-1 text-gray-400 text-sm">Sign in to your admin account</p>
    </div>

    <!-- Form -->
    <form class="space-y-5" @submit.prevent="handleLogin">
      <!-- Email -->
      <div>
        <div class="float-group">
          <input
            id="email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            placeholder=" "
            class="float-input peer"
            :class="{ 'has-error': showErr('email') }"
            @blur="touch('email')"
          />
          <label for="email" class="float-label">Email address</label>
        </div>
        <Transition name="ferr">
          <p v-if="showErr('email')" class="field-error-msg">
            <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
            {{ errors.email }}
          </p>
        </Transition>
      </div>

      <!-- Password -->
      <div>
        <div class="float-group">
          <input
            id="password"
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder=" "
            class="float-input peer pr-11"
            :class="{ 'has-error': showErr('password') }"
            @blur="touch('password')"
          />
          <label for="password" class="float-label">Password</label>
          <button
            type="button"
            tabindex="-1"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-aau-navy transition-colors"
            @click="showPassword = !showPassword"
          >
            <Icon :name="showPassword ? 'heroicons:eye-slash' : 'heroicons:eye'" class="h-5 w-5" />
          </button>
        </div>
        <Transition name="ferr">
          <p v-if="showErr('password')" class="field-error-msg">
            <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
            {{ errors.password }}
          </p>
        </Transition>
      </div>

      <!-- Remember + Forgot -->
      <div class="flex items-center justify-between">
        <label class="flex items-center gap-2 cursor-pointer select-none">
          <input
            v-model="rememberMe"
            type="checkbox"
            class="h-4 w-4 rounded border-gray-300 text-aau-navy focus:ring-aau-blue/30"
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

      <!-- Server error -->
      <Transition name="ferr">
        <div
          v-if="errors.server"
          class="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600"
        >
          <Icon name="heroicons:exclamation-circle" class="h-4 w-4 shrink-0" />
          {{ errors.server }}
        </div>
      </Transition>

      <!-- Submit -->
      <button
        type="submit"
        :disabled="loading"
        class="group relative w-full flex items-center justify-center gap-2 rounded-lg bg-aau-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-aau-navy-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-aau-navy/40 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Icon v-if="loading" name="heroicons:arrow-path" class="h-4 w-4 animate-spin" />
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
      <NuxtLink to="/register" class="font-semibold text-aau-gold hover:text-aau-gold-dark transition-colors">
        Request access
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

const { login } = useAuth()

// ── Form & state ──────────────────────────────────
const form = reactive({ email: '', password: '' })
const errors = reactive({ email: '', password: '', server: '' })
const touched = reactive({ email: false, password: false })
const loading = ref(false)
const showPassword = ref(false)
const rememberMe = ref(false)

// ── Validation helpers ────────────────────────────
function showErr(field: 'email' | 'password'): boolean {
  return !!(touched[field] && errors[field])
}

function touch(field: 'email' | 'password') {
  touched[field] = true
  validateField(field)
}

function validateField(field: 'email' | 'password') {
  if (field === 'email') {
    errors.email = !form.email
      ? 'Email is required'
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ? 'Enter a valid email address'
        : ''
  } else {
    errors.password = !form.password ? 'Password is required' : ''
  }
}

// Live re-validation after the field has been touched
watch(() => form.email, () => { if (touched.email) validateField('email') })
watch(() => form.password, () => { if (touched.password) validateField('password') })

function validateAll(): boolean {
  // Touch + validate ALL fields simultaneously so all errors appear at once
  touched.email = true
  touched.password = true
  validateField('email')
  validateField('password')
  return !errors.email && !errors.password
}

// ── Submit ────────────────────────────────────────
const handleLogin = async () => {
  errors.server = ''
  if (!validateAll()) return

  loading.value = true
  const result = await login(form.email, form.password)

  if (result.success) {
    await navigateTo('/')
  } else {
    errors.server = result.error || 'Invalid email or password'
  }
  loading.value = false
}
</script>

<style scoped>
.ferr-enter-active { transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1); }
.ferr-leave-active { transition: all 0.15s ease-in; }
.ferr-enter-from   { opacity: 0; transform: translateY(-5px); }
.ferr-leave-to     { opacity: 0; }
</style>
