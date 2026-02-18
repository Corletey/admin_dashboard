<template>
  <div>
    <Transition name="auth-morph" mode="out-in">
      <!-- ─── Success state ─── -->
      <div v-if="sent" key="success" class="text-center">
        <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
          <Icon name="heroicons:envelope-open" class="h-8 w-8 text-green-500" />
        </div>
        <h2 class="text-2xl font-bold text-aau-navy">Check your email</h2>
        <p class="mt-2 text-sm text-gray-400 max-w-sm mx-auto">
          We sent a 6-digit code to
          <span class="font-medium text-gray-600">{{ form.email }}</span>.
          It may take a minute to arrive.
        </p>

        <NuxtLink
          :to="`/verify-code?email=${encodeURIComponent(form.email)}`"
          class="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-aau-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-aau-navy-dark active:scale-[0.98]"
        >
          Enter verification code
          <Icon name="heroicons:arrow-right" class="h-4 w-4" />
        </NuxtLink>

        <div class="mt-4">
          <button
            class="text-sm text-gray-400 hover:text-aau-blue transition-colors"
            @click="resetForm"
          >
            Didn't receive it? Try again
          </button>
        </div>
      </div>

      <!-- ─── Email entry state ─── -->
      <div v-else key="form">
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
            Enter the email address linked to your account and we'll send you a 6-digit code.
          </p>
        </div>

        <form class="space-y-5" @submit.prevent="handleSubmit">
          <div>
            <div class="float-group">
              <input
                id="reset-email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': errors.email }"
              />
              <label for="reset-email" class="float-label">Email address</label>
            </div>
            <Transition name="ferr">
              <p v-if="errors.email" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
                {{ errors.email }}
              </p>
            </Transition>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="group relative w-full flex items-center justify-center gap-2 rounded-lg bg-aau-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-aau-navy-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-aau-navy/40 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Icon v-if="loading" name="heroicons:arrow-path" class="h-4 w-4 animate-spin" />
            <span>{{ loading ? 'Sending...' : 'Send Reset Code' }}</span>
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
definePageMeta({ layout: 'auth', middleware: 'guest' })

const api = useApi()

const form = reactive({ email: '' })
const errors = reactive({ email: '' })
const loading = ref(false)
const sent = ref(false)

function resetForm() {
  sent.value = false
  errors.email = ''
  form.email = ''
}

function validate(): boolean {
  errors.email = ''
  if (!form.email) {
    errors.email = 'Email is required'
    return false
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address'
    return false
  }
  return true
}

const handleSubmit = async () => {
  if (!validate()) return

  loading.value = true

  try {
    await api.post('/auth/forgot-password', { email: form.email })
    sent.value = true
  } catch {
    // Always show success to prevent email enumeration
    sent.value = true
  }

  loading.value = false
}
</script>

<style scoped>
.ferr-enter-active { transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1); }
.ferr-leave-active { transition: all 0.15s ease-in; }
.ferr-enter-from { opacity: 0; transform: translateY(-4px); }
.ferr-leave-to { opacity: 0; transform: translateY(-2px); }
</style>
