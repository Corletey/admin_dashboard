<template>
  <div>
    <!-- Header -->
    <div class="mb-8 text-center">
      <div class="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-aau-navy/[0.06]">
        <Icon name="heroicons:shield-check" class="h-7 w-7 text-aau-navy" />
      </div>
      <h2 class="text-2xl font-bold text-aau-navy">Verification code</h2>
      <p class="mt-2 text-sm text-gray-400 max-w-xs mx-auto">
        We sent a 6-digit code to
        <span class="font-medium text-gray-600">{{ email || 'your email' }}</span>
      </p>
    </div>

    <!-- OTP boxes -->
    <div class="flex justify-center gap-3 mb-6">
      <input
        v-for="(_, i) in digits"
        :key="i"
        :ref="(el) => setRef(el as HTMLInputElement, i)"
        v-model="digits[i]"
        type="text"
        inputmode="numeric"
        maxlength="1"
        class="otp-box"
        :class="{
          'otp-box--filled': digits[i],
          'otp-box--error': hasError,
        }"
        @input="handleInput(i, $event)"
        @keydown="handleKeydown(i, $event)"
        @paste="handlePaste"
        @focus="($event.target as HTMLInputElement).select()"
      />
    </div>

    <!-- Error message -->
    <Transition name="ferr">
      <div
        v-if="hasError"
        class="mb-5 flex items-center justify-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600"
      >
        <Icon name="heroicons:exclamation-circle" class="h-4 w-4 shrink-0" />
        {{ errorMsg }}
      </div>
    </Transition>

    <!-- Success message -->
    <Transition name="ferr">
      <div
        v-if="success"
        class="mb-5 flex items-center justify-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700"
      >
        <Icon name="heroicons:check-circle" class="h-4 w-4 shrink-0" />
        Code verified! Redirecting...
      </div>
    </Transition>

    <!-- Verify button -->
    <button
      :disabled="!isFilled || loading || success"
      class="w-full flex items-center justify-center gap-2 rounded-lg bg-aau-navy px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-aau-navy-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-aau-navy/40 focus:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed"
      @click="handleVerify"
    >
      <Icon v-if="loading" name="heroicons:arrow-path" class="h-4 w-4 animate-spin" />
      <span>{{ loading ? 'Verifying...' : 'Verify Code' }}</span>
    </button>

    <!-- Resend -->
    <div class="mt-6 text-center">
      <p class="text-sm text-gray-400">
        Didn't receive it?
        <button
          :disabled="resendCountdown > 0"
          class="font-medium transition-colors"
          :class="resendCountdown > 0 ? 'text-gray-300 cursor-not-allowed' : 'text-aau-blue hover:text-aau-navy'"
          @click="handleResend"
        >
          {{ resendCountdown > 0 ? `Resend in ${resendCountdown}s` : 'Resend code' }}
        </button>
      </p>
    </div>

    <!-- Back link -->
    <div class="mt-4 text-center">
      <NuxtLink
        to="/forgot-password"
        class="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-aau-navy transition-colors"
      >
        <Icon name="heroicons:arrow-left" class="h-3.5 w-3.5" />
        Back
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

const route = useRoute()
const api = useApi()

const email = computed(() => (route.query.email as string) || '')

// ── OTP state ──────────────────────────────────────
const DIGIT_COUNT = 6
const digits = ref<string[]>(Array(DIGIT_COUNT).fill(''))
const inputRefs: (HTMLInputElement | null)[] = Array(DIGIT_COUNT).fill(null)

function setRef(el: HTMLInputElement | null, i: number) {
  inputRefs[i] = el
}

const isFilled = computed(() => digits.value.every(d => d !== ''))
const code = computed(() => digits.value.join(''))

// ── Error / success ────────────────────────────────
const hasError = ref(false)
const errorMsg = ref('')
const success = ref(false)
const loading = ref(false)

function setError(msg: string) {
  errorMsg.value = msg
  hasError.value = true
  // Clear all boxes and shake them
  digits.value = Array(DIGIT_COUNT).fill('')
  nextTick(() => inputRefs[0]?.focus())
}

// ── Input handlers ─────────────────────────────────
function handleInput(i: number, event: Event) {
  const input = event.target as HTMLInputElement
  const val = input.value.replace(/\D/g, '').slice(-1)

  digits.value[i] = val
  hasError.value = false

  if (val && i < DIGIT_COUNT - 1) {
    nextTick(() => inputRefs[i + 1]?.focus())
  }
}

function handleKeydown(i: number, event: KeyboardEvent) {
  if (event.key === 'Backspace') {
    if (digits.value[i]) {
      digits.value[i] = ''
    } else if (i > 0) {
      digits.value[i - 1] = ''
      nextTick(() => inputRefs[i - 1]?.focus())
    }
    event.preventDefault()
  } else if (event.key === 'ArrowLeft' && i > 0) {
    inputRefs[i - 1]?.focus()
  } else if (event.key === 'ArrowRight' && i < DIGIT_COUNT - 1) {
    inputRefs[i + 1]?.focus()
  }
}

function handlePaste(event: ClipboardEvent) {
  event.preventDefault()
  const pasted = event.clipboardData?.getData('text').replace(/\D/g, '').slice(0, DIGIT_COUNT) || ''
  if (!pasted) return

  const arr = pasted.split('')
  for (let i = 0; i < DIGIT_COUNT; i++) {
    digits.value[i] = arr[i] ?? ''
  }
  // Focus last filled or last box
  const focusIdx = Math.min(arr.length, DIGIT_COUNT - 1)
  nextTick(() => inputRefs[focusIdx]?.focus())
}

// ── Verify ─────────────────────────────────────────
async function handleVerify() {
  if (!isFilled.value) return

  loading.value = true
  hasError.value = false

  try {
    await api.post('/auth/verify-code', { email: email.value, code: code.value })
    success.value = true
    setTimeout(() => navigateTo('/login'), 1500)
  } catch {
    setError('Incorrect code. Please try again.')
  }

  loading.value = false
}

// ── Resend ─────────────────────────────────────────
const resendCountdown = ref(60)
let timer: ReturnType<typeof setInterval> | null = null

function startCountdown() {
  resendCountdown.value = 60
  timer = setInterval(() => {
    resendCountdown.value--
    if (resendCountdown.value <= 0 && timer) {
      clearInterval(timer)
      timer = null
    }
  }, 1000)
}

async function handleResend() {
  if (resendCountdown.value > 0) return
  try {
    await api.post('/auth/forgot-password', { email: email.value })
  } catch {
    // silently ignore
  }
  digits.value = Array(DIGIT_COUNT).fill('')
  hasError.value = false
  startCountdown()
  nextTick(() => inputRefs[0]?.focus())
}

// Start countdown and auto-focus first box on mount
onMounted(() => {
  startCountdown()
  nextTick(() => inputRefs[0]?.focus())
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<style scoped>
.otp-box {
  @apply h-12 w-12 rounded-xl border-2 border-gray-200 bg-white text-center text-lg font-bold text-aau-navy outline-none transition-all duration-150 caret-transparent select-none;
}
.otp-box:focus {
  @apply border-aau-navy shadow-[0_0_0_3px_rgba(39,43,88,0.12)];
}
.otp-box--filled {
  @apply border-aau-navy bg-aau-navy/[0.04];
  animation: otp-bounce 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.otp-box--error {
  @apply border-red-400 bg-red-50 text-red-500;
  animation: otp-bounce 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes otp-bounce {
  0%, 100% { transform: scale(1); }
  40%       { transform: scale(1.08); }
  70%       { transform: scale(0.96); }
}

.ferr-enter-active { transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1); }
.ferr-leave-active { transition: all 0.15s ease-in; }
.ferr-enter-from { opacity: 0; transform: translateY(-4px); }
.ferr-leave-to { opacity: 0; transform: translateY(-2px); }
</style>
