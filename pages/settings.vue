<template>
  <div class="space-y-6">
    <!-- Page header -->
    <div>
      <h1 class="text-2xl font-bold text-aau-navy">Settings</h1>
      <p class="mt-1 text-sm text-gray-500">Manage your account and application preferences</p>
    </div>

    <!-- Tab navigation -->
    <div class="flex gap-1 border-b border-gray-200">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all duration-150 border-b-2 -mb-px"
        :class="activeTab === tab.key
          ? 'border-aau-navy text-aau-navy'
          : 'border-transparent text-gray-500 hover:text-gray-700'"
        @click="activeTab = tab.key"
      >
        <Icon :name="tab.icon" class="h-4 w-4" />
        {{ tab.label }}
      </button>
    </div>

    <!-- ── Profile tab ───────────────────────────────── -->
    <Transition name="tab-fade" mode="out-in">
      <div v-if="activeTab === 'profile'" key="profile" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Avatar card -->
        <UiCard class="flex flex-col items-center text-center lg:col-span-1">
          <div class="relative">
            <div class="flex h-24 w-24 items-center justify-center rounded-full bg-aau-navy/10">
              <span class="text-3xl font-bold text-aau-navy">
                {{ profileForm.name.charAt(0).toUpperCase() || 'A' }}
              </span>
            </div>
            <button
              class="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-aau-navy text-white shadow-md transition hover:bg-aau-navy-dark"
              title="Change avatar"
            >
              <Icon name="heroicons:camera" class="h-3.5 w-3.5" />
            </button>
          </div>
          <p class="mt-3 font-semibold text-gray-900">{{ profileForm.name || 'Your Name' }}</p>
          <p class="text-sm text-gray-400">{{ profileForm.email || 'your@email.com' }}</p>
          <UiBadge color="navy" class="mt-2">Admin</UiBadge>
        </UiCard>

        <!-- Profile form -->
        <UiCard title="Personal Information" class="lg:col-span-2">
          <form class="space-y-5 mt-2" @submit.prevent="saveProfile">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div class="float-group">
                  <input
                    id="p-name"
                    v-model="profileForm.name"
                    type="text"
                    placeholder=" "
                    class="float-input peer"
                  />
                  <label for="p-name" class="float-label">Full name</label>
                </div>
              </div>
              <div>
                <div class="float-group">
                  <input
                    id="p-email"
                    v-model="profileForm.email"
                    type="email"
                    placeholder=" "
                    class="float-input peer"
                  />
                  <label for="p-email" class="float-label">Email address</label>
                </div>
              </div>
            </div>

            <div>
              <div class="float-group">
                <input
                  id="p-title"
                  v-model="profileForm.title"
                  type="text"
                  placeholder=" "
                  class="float-input peer"
                />
                <label for="p-title" class="float-label">Job title</label>
              </div>
            </div>

            <div class="flex justify-end">
              <UiButton type="submit" :loading="profileSaving">
                Save Profile
              </UiButton>
            </div>

            <Transition name="ferr">
              <p v-if="profileSaved" class="text-sm text-green-600 text-right flex items-center justify-end gap-1">
                <Icon name="heroicons:check-circle" class="h-4 w-4" />
                Profile updated
              </p>
            </Transition>
          </form>
        </UiCard>
      </div>

      <!-- ── Security tab ──────────────────────────────── -->
      <div v-else-if="activeTab === 'security'" key="security" class="max-w-lg space-y-6">
        <!-- Change password -->
        <UiCard title="Change Password">
          <form class="space-y-4 mt-2" @submit.prevent="savePassword">
            <div class="float-group">
              <input
                id="s-current"
                v-model="passwordForm.current"
                type="password"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': passwordErrors.current }"
              />
              <label for="s-current" class="float-label">Current password</label>
            </div>
            <Transition name="ferr">
              <p v-if="passwordErrors.current" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3" />
                {{ passwordErrors.current }}
              </p>
            </Transition>

            <div class="float-group">
              <input
                id="s-new"
                v-model="passwordForm.newPass"
                type="password"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': passwordErrors.newPass }"
              />
              <label for="s-new" class="float-label">New password</label>
            </div>
            <Transition name="ferr">
              <p v-if="passwordErrors.newPass" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3" />
                {{ passwordErrors.newPass }}
              </p>
            </Transition>

            <div class="float-group">
              <input
                id="s-confirm"
                v-model="passwordForm.confirm"
                type="password"
                placeholder=" "
                class="float-input peer"
                :class="{ 'has-error': passwordErrors.confirm }"
              />
              <label for="s-confirm" class="float-label">Confirm new password</label>
            </div>
            <Transition name="ferr">
              <p v-if="passwordErrors.confirm" class="field-error-msg">
                <Icon name="heroicons:exclamation-circle" class="h-3 w-3" />
                {{ passwordErrors.confirm }}
              </p>
            </Transition>

            <UiButton type="submit">Update Password</UiButton>
          </form>
        </UiCard>

        <!-- Active sessions (placeholder) -->
        <UiCard title="Active Sessions">
          <div class="mt-2 space-y-3">
            <div
              v-for="session in sessions"
              :key="session.id"
              class="flex items-center justify-between rounded-lg border border-gray-100 px-3 py-2.5"
            >
              <div class="flex items-center gap-3">
                <Icon :name="session.icon" class="h-5 w-5 text-gray-400" />
                <div>
                  <p class="text-sm font-medium text-gray-700">{{ session.device }}</p>
                  <p class="text-xs text-gray-400">{{ session.location }} · {{ session.time }}</p>
                </div>
              </div>
              <span
                v-if="session.current"
                class="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full"
              >
                Current
              </span>
              <button
                v-else
                class="text-xs text-red-500 hover:text-red-700 transition-colors"
              >
                Revoke
              </button>
            </div>
          </div>
        </UiCard>
      </div>

      <!-- ── Notifications tab ──────────────────────────── -->
      <div v-else-if="activeTab === 'notifications'" key="notifications" class="max-w-lg">
        <UiCard title="Notification Preferences">
          <div class="mt-2 space-y-1">
            <div
              v-for="pref in notifPrefs"
              :key="pref.key"
              class="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
            >
              <div>
                <p class="text-sm font-medium text-gray-700">{{ pref.label }}</p>
                <p class="text-xs text-gray-400 mt-0.5">{{ pref.description }}</p>
              </div>
              <!-- Toggle switch -->
              <button
                class="relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 focus:outline-none"
                :class="pref.enabled ? 'bg-aau-navy' : 'bg-gray-200'"
                @click="pref.enabled = !pref.enabled"
              >
                <span
                  class="inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform duration-200"
                  :class="pref.enabled ? 'translate-x-4' : 'translate-x-1'"
                />
              </button>
            </div>
          </div>
          <div class="mt-4">
            <UiButton @click="saveNotifications">Save Preferences</UiButton>
          </div>
        </UiCard>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

// ── Tabs ───────────────────────────────────────────
const tabs = [
  { key: 'profile', label: 'Profile', icon: 'heroicons:user' },
  { key: 'security', label: 'Security', icon: 'heroicons:lock-closed' },
  { key: 'notifications', label: 'Notifications', icon: 'heroicons:bell' },
]
const activeTab = ref('profile')

// ── Profile form ───────────────────────────────────
const profileForm = reactive({ name: 'Kwame Asante', email: 'k.asante@aau.org', title: 'System Administrator' })
const profileSaving = ref(false)
const profileSaved = ref(false)

async function saveProfile() {
  profileSaving.value = true
  // TODO: Replace with API call
  await new Promise(r => setTimeout(r, 600))
  profileSaving.value = false
  profileSaved.value = true
  setTimeout(() => { profileSaved.value = false }, 3000)
}

// ── Password form ──────────────────────────────────
const passwordForm = reactive({ current: '', newPass: '', confirm: '' })
const passwordErrors = reactive({ current: '', newPass: '', confirm: '' })

function validatePassword(): boolean {
  passwordErrors.current = ''
  passwordErrors.newPass = ''
  passwordErrors.confirm = ''
  let valid = true

  if (!passwordForm.current) { passwordErrors.current = 'Current password is required'; valid = false }
  if (passwordForm.newPass.length < 8) { passwordErrors.newPass = 'At least 8 characters required'; valid = false }
  if (passwordForm.newPass !== passwordForm.confirm) { passwordErrors.confirm = 'Passwords do not match'; valid = false }

  return valid
}

async function savePassword() {
  if (!validatePassword()) return
  // TODO: API call
}

// ── Sessions (mock) ────────────────────────────────
const sessions = [
  { id: '1', device: 'Chrome on Windows', location: 'Accra, Ghana', time: 'Active now', icon: 'heroicons:computer-desktop', current: true },
  { id: '2', device: 'Safari on iPhone', location: 'Kumasi, Ghana', time: '2 hours ago', icon: 'heroicons:device-phone-mobile', current: false },
]

// ── Notifications ──────────────────────────────────
const notifPrefs = reactive([
  { key: 'new_user', label: 'New user registrations', description: 'Get notified when a new user registers', enabled: true },
  { key: 'login_alert', label: 'Login from new device', description: 'Security alerts for unrecognized logins', enabled: true },
  { key: 'system', label: 'System updates', description: 'Maintenance windows and system announcements', enabled: false },
  { key: 'reports', label: 'Weekly reports', description: 'Receive a summary report every Monday', enabled: true },
])

async function saveNotifications() {
  // TODO: API call
}
</script>

<style scoped>
.tab-fade-enter-active { transition: all 0.2s ease-out; }
.tab-fade-leave-active { transition: all 0.15s ease-in; }
.tab-fade-enter-from { opacity: 0; transform: translateY(6px); }
.tab-fade-leave-to { opacity: 0; }

.ferr-enter-active { transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1); }
.ferr-leave-active { transition: all 0.15s ease-in; }
.ferr-enter-from { opacity: 0; transform: translateY(-4px); }
.ferr-leave-to { opacity: 0; transform: translateY(-2px); }
</style>
