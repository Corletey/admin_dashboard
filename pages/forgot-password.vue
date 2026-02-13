<template>
  <div>
    <!-- ─── Success state ─────────────────────────────── -->
    <Transition name="error" mode="out-in">
      <div v-if="sent" key="success" class="text-center">
        <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
          <Icon name="heroicons:envelope-open" class="h-8 w-8 text-green-500" />
        </div>
        <h2 class="text-2xl font-bold text-aau-navy">Check your email</h2>
        <p class="mt-2 text-sm text-gray-400 max-w-sm mx-auto">
          We sent a password reset link to
          <span class="font-medium text-gray-600">{{ form.email }}</span>.
          It may take a minute to arrive.
        </p>

        <button
          class="mt-8 text-sm font-medium text-aau-blue hover:text-aau-navy transition-colors"
          @click="resetForm"
        >
          Didn't receive it? Try again
        </button>

        <div class="mt-6">
          <NuxtLink
            to="/login"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-aau-navy hover:text-aau-navy-dark transition-colors"
          >
            <Icon name="heroicons:arrow-left" class="h-4 w-4" />
            Back to login
          </NuxtLink>
        </div>
      </div>

      <!-- ─── Email entry state ─────────────────────────── -->
      <div v-else key="form">
        <!-- Header -->
        <div class="mb-8">
          <NuxtLink
            to="/login"
            class="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-aau-navy transition-colors mb-4"
          >
            <Icon name="heroicons:arrow-left" class="h-4 w-4" />
            Back to login
          </NuxtLink>
          <h2 class="text-2xl font-bold text-aau-navy">Reset your password</h2>
          <p class="mt-1 text-gray-400 text-sm">
            Enter the email address linked to your account and we'll send you a reset link.
          </p>
        </div>

        <!-- Form -->
        <form
          ref="formRef"
          class="space-y-5"
          @submit.prevent="handleSubmit"
        >
          <!-- Email -->
          <div class="float-group">
            <input
              id="reset-email"
              v-model="form.email"
              type="email"
              required
              autocomplete="email"
              placeholder=" "
              class="float-input peer"
              :class="{ 'has-error': error }"
            />
            <label for="reset-email" class="float-label">Email address</label>
          </div>

          <!-- Error -->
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
            <span>{{ loading ? 'Sending...' : 'Send Reset Link' }}</span>
            <Icon
              v-if="!loading"
              name="heroicons:paper-airplane"
              class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </button>
        </form>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const api = useApi()

const formRef = ref<HTMLFormElement | null>(null)
const form = reactive({ email: '' })
const loading = ref(false)
const error = ref<string | null>(null)
const sent = ref(false)

function resetForm() {
  sent.value = false
  error.value = null
  form.email = ''
}

const handleSubmit = async () => {
  error.value = null

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    error.value = 'Enter a valid email address'
    formRef.value?.classList.add('anim-shake')
    setTimeout(() => formRef.value?.classList.remove('anim-shake'), 400)
    return
  }

  loading.value = true

  try {
    await api.post('/auth/forgot-password', { email: form.email })
    sent.value = true
  } catch {
    // Show success even on error to avoid email enumeration
    sent.value = true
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
