<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-aau-navy">Create an account</h2>
      <p class="mt-1 text-gray-400 text-sm">Request access to the admin dashboard</p>
    </div>

    <!-- Form -->
    <form
      ref="formRef"
      class="space-y-5"
      @submit.prevent="handleRegister"
    >
      <!-- Full name -->
      <div class="float-group">
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          autocomplete="name"
          placeholder=" "
          class="float-input peer"
          :class="{ 'has-error': errors.name }"
        />
        <label for="name" class="float-label">Full name</label>
        <p v-if="errors.name" class="mt-1 text-xs text-red-500">{{ errors.name }}</p>
      </div>

      <!-- Email -->
      <div class="float-group">
        <input
          id="reg-email"
          v-model="form.email"
          type="email"
          required
          autocomplete="email"
          placeholder=" "
          class="float-input peer"
          :class="{ 'has-error': errors.email }"
        />
        <label for="reg-email" class="float-label">Email address</label>
        <p v-if="errors.email" class="mt-1 text-xs text-red-500">{{ errors.email }}</p>
      </div>

      <!-- Password -->
      <div class="float-group">
        <input
          id="reg-password"
          v-model="form.password"
          :type="showPassword ? 'text' : 'password'"
          required
          autocomplete="new-password"
          placeholder=" "
          class="float-input peer pr-11"
          :class="{ 'has-error': errors.password }"
        />
        <label for="reg-password" class="float-label">Password</label>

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
        <p v-if="errors.password" class="mt-1 text-xs text-red-500">{{ errors.password }}</p>
      </div>

      <!-- Confirm password -->
      <div class="float-group">
        <input
          id="reg-confirm"
          v-model="form.confirmPassword"
          :type="showPassword ? 'text' : 'password'"
          required
          autocomplete="new-password"
          placeholder=" "
          class="float-input peer"
          :class="{ 'has-error': errors.confirmPassword }"
        />
        <label for="reg-confirm" class="float-label">Confirm password</label>
        <p v-if="errors.confirmPassword" class="mt-1 text-xs text-red-500">{{ errors.confirmPassword }}</p>
      </div>

      <!-- Password strength hint -->
      <div class="flex items-center gap-2">
        <div class="flex gap-1 flex-1">
          <div
            v-for="i in 4"
            :key="i"
            class="h-1 flex-1 rounded-full transition-colors duration-300"
            :class="i <= passwordStrength ? strengthColor : 'bg-gray-200'"
          />
        </div>
        <span class="text-xs text-gray-400">{{ strengthLabel }}</span>
      </div>

      <!-- Server error -->
      <Transition name="error">
        <div
          v-if="serverError"
          class="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600"
        >
          <Icon name="heroicons:exclamation-circle" class="h-4 w-4 shrink-0" />
          {{ serverError }}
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
        <span>{{ loading ? 'Creating account...' : 'Create Account' }}</span>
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

    <!-- Login link -->
    <p class="mt-6 text-center text-sm text-gray-500">
      Already have an account?
      <NuxtLink
        to="/login"
        class="font-semibold text-aau-gold hover:text-aau-gold-dark transition-colors"
      >
        Sign in
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const { register } = useAuth()

const formRef = ref<HTMLFormElement | null>(null)
const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})
const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})
const loading = ref(false)
const serverError = ref<string | null>(null)
const showPassword = ref(false)

// Password strength
const passwordStrength = computed(() => {
  const p = form.password
  if (!p) return 0
  let score = 0
  if (p.length >= 8) score++
  if (/[A-Z]/.test(p)) score++
  if (/[0-9]/.test(p)) score++
  if (/[^A-Za-z0-9]/.test(p)) score++
  return score
})

const strengthColor = computed(() => {
  const map: Record<number, string> = {
    1: 'bg-red-400',
    2: 'bg-orange-400',
    3: 'bg-aau-gold',
    4: 'bg-green-500',
  }
  return map[passwordStrength.value] || 'bg-gray-200'
})

const strengthLabel = computed(() => {
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  return labels[passwordStrength.value] || ''
})

function validate(): boolean {
  let valid = true
  errors.name = ''
  errors.email = ''
  errors.password = ''
  errors.confirmPassword = ''

  if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters'
    valid = false
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address'
    valid = false
  }

  if (form.password.length < 8) {
    errors.password = 'Password must be at least 8 characters'
    valid = false
  }

  if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match'
    valid = false
  }

  return valid
}

const handleRegister = async () => {
  serverError.value = null

  if (!validate()) {
    formRef.value?.classList.add('anim-shake')
    setTimeout(() => formRef.value?.classList.remove('anim-shake'), 400)
    return
  }

  loading.value = true

  const result = await register(form.email, form.password, form.name)

  if (result.success) {
    await navigateTo('/')
  } else {
    serverError.value = result.error || 'Registration failed'
    formRef.value?.classList.add('anim-shake')
    setTimeout(() => formRef.value?.classList.remove('anim-shake'), 400)
  }

  loading.value = false
}
</script>

<style scoped>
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
