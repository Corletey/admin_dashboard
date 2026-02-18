<template>
  <div>
    <!-- Header -->
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-aau-navy">Create an account</h2>
      <p class="mt-1 text-gray-400 text-sm">Request access to the admin dashboard</p>
    </div>

    <!-- ── Step tracker ───────────────────────────────── -->
    <div class="flex items-start mb-8">
      <template v-for="(p, i) in phases" :key="i">
        <!-- Step bubble + label -->
        <div class="flex flex-col items-center shrink-0">
          <div
            class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300"
            :class="stepBubbleClass(i)"
          >
            <Icon v-if="i < phase" name="heroicons:check" class="h-4 w-4" />
            <span v-else>{{ i + 1 }}</span>
          </div>
          <span
            class="mt-1.5 text-[10px] font-medium whitespace-nowrap transition-colors duration-300"
            :class="i <= phase ? 'text-aau-navy' : 'text-gray-400'"
          >
            {{ p.label }}
          </span>
        </div>

        <!-- Connector line between steps (aligned to circle center = mt-4) -->
        <div
          v-if="i < phases.length - 1"
          class="flex-1 h-px mt-4 mx-2 transition-all duration-500"
          :class="i < phase ? 'bg-aau-gold' : 'bg-gray-200'"
        />
      </template>
    </div>

    <!-- ── Phase content with directional slide ───────── -->
    <div class="relative overflow-hidden">
      <Transition :name="transitionName" mode="out-in">
        <!-- Phase 0 — Personal Info -->
        <div v-if="phase === 0" key="0" class="space-y-5">
          <!-- Name -->
          <div>
            <div class="float-group">
              <input
                id="r-name"
                v-model="form.name"
                type="text"
                autocomplete="name"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': showErr('name') }"
                @blur="touch('name')"
              />
              <label for="r-name" class="float-label">Full name</label>
            </div>
            <Transition name="ferr">
              <p v-if="showErr('name')" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
                {{ errors.name }}
              </p>
            </Transition>
          </div>

          <!-- Email -->
          <div>
            <div class="float-group">
              <input
                id="r-email"
                v-model="form.email"
                type="email"
                autocomplete="email"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': showErr('email') }"
                @blur="touch('email')"
              />
              <label for="r-email" class="float-label">Email address</label>
            </div>
            <Transition name="ferr">
              <p v-if="showErr('email')" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
                {{ errors.email }}
              </p>
            </Transition>
          </div>

          <!-- Institution (optional context) -->
          <div>
            <div class="float-group">
              <input
                id="r-institution"
                v-model="form.institution"
                type="text"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': showErr('institution') }"
                @blur="touch('institution')"
              />
              <label for="r-institution" class="float-label">Institution / Organisation</label>
            </div>
            <Transition name="ferr">
              <p v-if="showErr('institution')" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
                {{ errors.institution }}
              </p>
            </Transition>
          </div>

          <!-- Role -->
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1.5">Your role</label>
            <div class="grid grid-cols-2 gap-2">
              <button
                v-for="r in roleOptions"
                :key="r.value"
                type="button"
                class="flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-all duration-150 text-left"
                :class="form.role === r.value
                  ? 'border-aau-navy bg-aau-navy/[0.04] text-aau-navy font-medium'
                  : 'border-gray-200 text-gray-500 hover:border-gray-300'"
                @click="form.role = r.value"
              >
                <Icon :name="r.icon" class="h-4 w-4 shrink-0" />
                {{ r.label }}
              </button>
            </div>
          </div>
        </div>

        <!-- Phase 1 — Security -->
        <div v-else-if="phase === 1" key="1" class="space-y-5">
          <!-- Password -->
          <div>
            <div class="float-group">
              <input
                id="r-password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder=" "
                class="float-input peer pr-11"
                :class="{ 'has-error': showErr('password') }"
                @blur="touch('password')"
              />
              <label for="r-password" class="float-label">Password</label>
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

          <!-- Confirm password -->
          <div>
            <div class="float-group">
              <input
                id="r-confirm"
                v-model="form.confirmPassword"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': showErr('confirmPassword') }"
                @blur="touch('confirmPassword')"
              />
              <label for="r-confirm" class="float-label">Confirm password</label>
            </div>
            <Transition name="ferr">
              <p v-if="showErr('confirmPassword')" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
                {{ errors.confirmPassword }}
              </p>
            </Transition>
          </div>

          <!-- Strength meter -->
          <div class="flex items-center gap-2">
            <div class="flex gap-1 flex-1">
              <div
                v-for="i in 4"
                :key="i"
                class="h-1 flex-1 rounded-full transition-all duration-300"
                :class="i <= passwordStrength ? strengthColor : 'bg-gray-200'"
              />
            </div>
            <span class="text-xs text-gray-400 w-10 text-right">{{ strengthLabel }}</span>
          </div>

          <!-- Tips -->
          <ul class="space-y-1.5 rounded-lg bg-gray-50 px-4 py-3 text-xs text-gray-500">
            <li
              v-for="tip in passwordTips"
              :key="tip.rule"
              class="flex items-center gap-2 transition-colors duration-200"
              :class="tip.met ? 'text-green-600' : 'text-gray-400'"
            >
              <Icon
                :name="tip.met ? 'heroicons:check-circle' : 'heroicons:x-circle'"
                class="h-3.5 w-3.5 shrink-0"
              />
              {{ tip.label }}
            </li>
          </ul>
        </div>

        <!-- Phase 2 — Review -->
        <div v-else key="2" class="space-y-5">
          <!-- Summary card -->
          <div class="rounded-xl border border-gray-200 bg-gray-50 divide-y divide-gray-200 overflow-hidden">
            <div class="flex items-center gap-3 px-4 py-3">
              <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-aau-navy/10">
                <span class="text-sm font-bold text-aau-navy">{{ form.name.charAt(0).toUpperCase() }}</span>
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-gray-900 truncate">{{ form.name }}</p>
                <p class="text-xs text-gray-400 truncate">{{ form.email }}</p>
              </div>
            </div>
            <div class="grid grid-cols-2 divide-x divide-gray-200">
              <div class="px-4 py-3">
                <p class="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Institution</p>
                <p class="text-sm text-gray-700 mt-0.5 truncate">{{ form.institution || '—' }}</p>
              </div>
              <div class="px-4 py-3">
                <p class="text-[10px] uppercase tracking-wider text-gray-400 font-medium">Role</p>
                <p class="text-sm text-gray-700 mt-0.5 capitalize">{{ form.role }}</p>
              </div>
            </div>
          </div>

          <!-- Edit shortcut links -->
          <div class="flex gap-4 text-xs">
            <button type="button" class="text-aau-blue hover:text-aau-navy transition-colors" @click="goToPhase(0)">
              Edit personal info
            </button>
            <button type="button" class="text-aau-blue hover:text-aau-navy transition-colors" @click="goToPhase(1)">
              Change password
            </button>
          </div>

          <!-- Agreement -->
          <label class="flex items-start gap-3 cursor-pointer group">
            <input
              v-model="agreed"
              type="checkbox"
              class="mt-0.5 h-4 w-4 rounded border-gray-300 text-aau-navy focus:ring-aau-blue/30 transition shrink-0"
            />
            <span class="text-sm text-gray-500 leading-relaxed group-hover:text-gray-700 transition-colors">
              I confirm that the information provided is accurate and I agree to the
              <span class="font-medium text-aau-navy">Terms of Use</span> for the AAU Admin Dashboard.
            </span>
          </label>

          <Transition name="ferr">
            <p v-if="agreeError" class="field-error-msg -mt-2">
              <Icon name="heroicons:exclamation-circle" class="h-3 w-3 shrink-0" />
              {{ agreeError }}
            </p>
          </Transition>

          <!-- Server error -->
          <Transition name="ferr">
            <div
              v-if="serverError"
              class="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600"
            >
              <Icon name="heroicons:exclamation-circle" class="h-4 w-4 shrink-0" />
              {{ serverError }}
            </div>
          </Transition>
        </div>
      </Transition>
    </div>

    <!-- ── Navigation buttons ─────────────────────────── -->
    <div class="flex items-center justify-between mt-6">
      <!-- Back button -->
      <button
        v-if="phase > 0"
        type="button"
        class="flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-aau-navy transition-colors"
        @click="prevPhase"
      >
        <Icon name="heroicons:arrow-left" class="h-4 w-4" />
        Back
      </button>
      <div v-else />

      <!-- Continue / Submit -->
      <button
        :disabled="loading"
        class="group flex items-center justify-center gap-2 rounded-lg bg-aau-navy px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-aau-navy-dark active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-aau-navy/40 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        @click="handleNext"
      >
        <Icon v-if="loading" name="heroicons:arrow-path" class="h-4 w-4 animate-spin" />
        <span>{{ phase === phases.length - 1 ? (loading ? 'Creating...' : 'Create Account') : 'Continue' }}</span>
        <Icon
          v-if="!loading"
          name="heroicons:arrow-right"
          class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
        />
      </button>
    </div>

    <!-- ── Login link ──────────────────────────────────── -->
    <div class="mt-8 flex items-center gap-3">
      <div class="h-px flex-1 bg-gray-200" />
      <span class="text-xs text-gray-400 uppercase tracking-wider">or</span>
      <div class="h-px flex-1 bg-gray-200" />
    </div>
    <p class="mt-6 text-center text-sm text-gray-500">
      Already have an account?
      <NuxtLink to="/login" class="font-semibold text-aau-gold hover:text-aau-gold-dark transition-colors">
        Sign in
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })

const { register } = useAuth()

// ── Phases ────────────────────────────────────────
const phases = [
  { label: 'Personal Info' },
  { label: 'Security' },
  { label: 'Review' },
]

const phase = ref(0)
const direction = ref<'next' | 'prev'>('next')
const transitionName = computed(() => `phase-${direction.value}`)

function stepBubbleClass(i: number) {
  if (i < phase.value) return 'bg-aau-gold text-white'
  if (i === phase.value) return 'bg-aau-navy text-white ring-4 ring-aau-navy/20'
  return 'bg-gray-100 text-gray-400'
}

// ── Form data ─────────────────────────────────────
const form = reactive({
  name: '',
  email: '',
  institution: '',
  role: 'user',
  password: '',
  confirmPassword: '',
})

const roleOptions = [
  { value: 'admin', label: 'Administrator', icon: 'heroicons:shield-check' },
  { value: 'moderator', label: 'Moderator', icon: 'heroicons:user-circle' },
  { value: 'analyst', label: 'Analyst', icon: 'heroicons:chart-bar' },
  { value: 'user', label: 'Staff User', icon: 'heroicons:user' },
]

// ── Validation state ──────────────────────────────
type Field = 'name' | 'email' | 'institution' | 'password' | 'confirmPassword'

const errors = reactive<Record<Field, string>>({
  name: '', email: '', institution: '', password: '', confirmPassword: '',
})

const touched = reactive<Record<Field, boolean>>({
  name: false, email: false, institution: false, password: false, confirmPassword: false,
})

function showErr(field: Field): boolean {
  return !!(touched[field] && errors[field])
}

function touch(field: Field) {
  touched[field] = true
  validateField(field)
}

function validateField(field: Field) {
  switch (field) {
    case 'name':
      errors.name = form.name.trim().length < 2 ? 'Name must be at least 2 characters' : ''
      break
    case 'email':
      errors.email = !form.email
        ? 'Email is required'
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
          ? 'Enter a valid email address'
          : ''
      break
    case 'institution':
      errors.institution = !form.institution.trim() ? 'Institution is required' : ''
      break
    case 'password':
      errors.password = form.password.length < 8 ? 'Password must be at least 8 characters' : ''
      break
    case 'confirmPassword':
      errors.confirmPassword = !form.confirmPassword
        ? 'Please confirm your password'
        : form.password !== form.confirmPassword
          ? 'Passwords do not match'
          : ''
      break
  }
}

// Re-validate on change if already touched (live feedback)
watch(() => form.name, () => { if (touched.name) validateField('name') })
watch(() => form.email, () => { if (touched.email) validateField('email') })
watch(() => form.institution, () => { if (touched.institution) validateField('institution') })
watch(() => form.password, () => {
  if (touched.password) validateField('password')
  if (touched.confirmPassword) validateField('confirmPassword')
})
watch(() => form.confirmPassword, () => { if (touched.confirmPassword) validateField('confirmPassword') })

// Fields per phase — all touched + validated simultaneously on Next
const phaseFields: Field[][] = [
  ['name', 'email', 'institution'],
  ['password', 'confirmPassword'],
  [],
]

function validatePhase(): boolean {
  const fields = phaseFields[phase.value]
  // Touch + validate ALL at once → all errors appear simultaneously
  fields.forEach(f => { touched[f] = true; validateField(f) })
  return fields.every(f => !errors[f])
}

// ── Phase navigation ──────────────────────────────
function nextPhase() {
  if (!validatePhase()) return
  direction.value = 'next'
  phase.value++
}

function prevPhase() {
  direction.value = 'prev'
  phase.value--
}

function goToPhase(target: number) {
  direction.value = target < phase.value ? 'prev' : 'next'
  phase.value = target
}

// ── Password helpers ──────────────────────────────
const showPassword = ref(false)

const passwordStrength = computed(() => {
  const p = form.password
  if (!p) return 0
  let s = 0
  if (p.length >= 8) s++
  if (/[A-Z]/.test(p)) s++
  if (/[0-9]/.test(p)) s++
  if (/[^A-Za-z0-9]/.test(p)) s++
  return s
})

const strengthColor = computed(() => {
  const map: Record<number, string> = { 1: 'bg-red-400', 2: 'bg-orange-400', 3: 'bg-aau-gold', 4: 'bg-green-500' }
  return map[passwordStrength.value] || 'bg-gray-200'
})

const strengthLabel = computed(() => ['', 'Weak', 'Fair', 'Good', 'Strong'][passwordStrength.value] || '')

const passwordTips = computed(() => [
  { rule: 'length', label: 'At least 8 characters', met: form.password.length >= 8 },
  { rule: 'upper', label: 'One uppercase letter', met: /[A-Z]/.test(form.password) },
  { rule: 'number', label: 'One number', met: /[0-9]/.test(form.password) },
  { rule: 'special', label: 'One special character', met: /[^A-Za-z0-9]/.test(form.password) },
])

// ── Submit ────────────────────────────────────────
const loading = ref(false)
const agreed = ref(false)
const agreeError = ref('')
const serverError = ref('')

async function handleNext() {
  if (phase.value < phases.length - 1) {
    nextPhase()
    return
  }

  // Final submit
  agreeError.value = ''
  serverError.value = ''

  if (!agreed.value) {
    agreeError.value = 'Please confirm the information is accurate'
    return
  }

  loading.value = true
  const result = await register(form.email, form.password, form.name)

  if (result.success) {
    await navigateTo('/verify-code?email=' + encodeURIComponent(form.email))
  } else {
    serverError.value = result.error || 'Registration failed. Please try again.'
  }
  loading.value = false
}
</script>

<style scoped>
/* ── Directional slide transitions between phases ── */
.phase-next-enter-active,
.phase-prev-enter-active {
  transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
}
.phase-next-leave-active,
.phase-prev-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 1, 1);
  position: absolute;
  width: 100%;
}

.phase-next-enter-from { opacity: 0; transform: translateX(28px); }
.phase-next-leave-to   { opacity: 0; transform: translateX(-28px); }

.phase-prev-enter-from { opacity: 0; transform: translateX(-28px); }
.phase-prev-leave-to   { opacity: 0; transform: translateX(28px); }

/* ── Field error message transitions ─────────────── */
.ferr-enter-active { transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1); }
.ferr-leave-active { transition: all 0.15s ease-in; }
.ferr-enter-from   { opacity: 0; transform: translateY(-5px); }
.ferr-leave-to     { opacity: 0; }
</style>
