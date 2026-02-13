<template>
  <div class="space-y-6">
    <!-- Page header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-aau-navy">Users</h1>
        <p class="mt-1 text-sm text-gray-500">Manage user accounts and permissions</p>
      </div>
      <UiButton @click="openCreateModal">
        <Icon name="heroicons:plus" class="h-4 w-4" />
        Add User
      </UiButton>
    </div>

    <!-- Filters bar -->
    <UiCard>
      <div class="flex flex-col sm:flex-row gap-3">
        <!-- Search -->
        <div class="relative flex-1">
          <Icon name="heroicons:magnifying-glass" class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            v-model="search"
            type="text"
            placeholder="Search by name or email..."
            class="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-4 text-sm text-gray-700 outline-none transition-colors focus:border-aau-blue focus:ring-1 focus:ring-aau-blue/30"
          />
        </div>
        <!-- Role filter -->
        <select
          v-model="roleFilter"
          class="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-aau-blue focus:ring-1 focus:ring-aau-blue/30"
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
          <option value="user">User</option>
        </select>
        <!-- Status filter -->
        <select
          v-model="statusFilter"
          class="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-aau-blue focus:ring-1 focus:ring-aau-blue/30"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
    </UiCard>

    <!-- Users table -->
    <UiCard>
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">User</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Role</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden sm:table-cell">Status</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 hidden md:table-cell">Joined</th>
              <th class="pb-3 text-xs font-semibold uppercase tracking-wider text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            <tr v-for="u in filteredUsers" :key="u.id" class="group hover:bg-gray-50/50 transition-colors">
              <!-- User info -->
              <td class="py-3.5">
                <div class="flex items-center gap-3">
                  <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-aau-navy/10">
                    <span class="text-sm font-semibold text-aau-navy">{{ u.name.charAt(0).toUpperCase() }}</span>
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm font-medium text-gray-900 truncate">{{ u.name }}</p>
                    <p class="text-xs text-gray-400 truncate">{{ u.email }}</p>
                  </div>
                </div>
              </td>
              <!-- Role -->
              <td class="py-3.5">
                <UiBadge :color="roleBadgeColor(u.role)">{{ u.role }}</UiBadge>
              </td>
              <!-- Status -->
              <td class="py-3.5 hidden sm:table-cell">
                <span class="inline-flex items-center gap-1.5 text-xs font-medium" :class="u.active ? 'text-green-600' : 'text-gray-400'">
                  <span class="h-1.5 w-1.5 rounded-full" :class="u.active ? 'bg-green-500' : 'bg-gray-300'" />
                  {{ u.active ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <!-- Joined -->
              <td class="py-3.5 hidden md:table-cell">
                <span class="text-sm text-gray-500">{{ formatDate(u.createdAt) }}</span>
              </td>
              <!-- Actions -->
              <td class="py-3.5 text-right">
                <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    class="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-aau-navy transition-colors"
                    title="View"
                    @click="viewUser(u)"
                  >
                    <Icon name="heroicons:eye" class="h-4 w-4" />
                  </button>
                  <button
                    class="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-aau-blue transition-colors"
                    title="Edit"
                    @click="editUser(u)"
                  >
                    <Icon name="heroicons:pencil-square" class="h-4 w-4" />
                  </button>
                  <button
                    class="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                    title="Delete"
                    @click="confirmDelete(u)"
                  >
                    <Icon name="heroicons:trash" class="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty state -->
        <div v-if="filteredUsers.length === 0" class="py-12 text-center">
          <Icon name="heroicons:users" class="mx-auto h-10 w-10 text-gray-300" />
          <p class="mt-3 text-sm font-medium text-gray-500">No users found</p>
          <p class="mt-1 text-xs text-gray-400">Try adjusting your search or filters</p>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="filteredUsers.length > 0" class="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
        <p class="text-xs text-gray-400">
          Showing <span class="font-medium text-gray-600">{{ filteredUsers.length }}</span> of
          <span class="font-medium text-gray-600">{{ mockUsers.length }}</span> users
        </p>
        <div class="flex gap-1">
          <button
            v-for="p in totalPages"
            :key="p"
            class="h-8 min-w-[2rem] rounded-lg px-2 text-xs font-medium transition-colors"
            :class="currentPage === p ? 'bg-aau-navy text-white' : 'text-gray-500 hover:bg-gray-100'"
            @click="currentPage = p"
          >
            {{ p }}
          </button>
        </div>
      </div>
    </UiCard>

    <!-- View/Edit Modal -->
    <UiModal v-model="showModal" :title="modalTitle" size="md">
      <div class="space-y-4">
        <!-- Name -->
        <div class="float-group">
          <input
            id="modal-name"
            v-model="modalForm.name"
            type="text"
            required
            placeholder=" "
            class="float-input peer"
            :disabled="modalMode === 'view'"
          />
          <label for="modal-name" class="float-label">Full Name</label>
        </div>
        <!-- Email -->
        <div class="float-group">
          <input
            id="modal-email"
            v-model="modalForm.email"
            type="email"
            required
            placeholder=" "
            class="float-input peer"
            :disabled="modalMode === 'view'"
          />
          <label for="modal-email" class="float-label">Email Address</label>
        </div>
        <!-- Role -->
        <div>
          <label class="block text-xs font-medium text-gray-500 mb-1">Role</label>
          <select
            v-model="modalForm.role"
            :disabled="modalMode === 'view'"
            class="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-aau-blue focus:ring-1 focus:ring-aau-blue/30 disabled:bg-gray-50 disabled:text-gray-500"
          >
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
            <option value="user">User</option>
          </select>
        </div>
        <!-- Password (create only) -->
        <div v-if="modalMode === 'create'" class="float-group">
          <input
            id="modal-password"
            v-model="modalForm.password"
            type="password"
            required
            placeholder=" "
            class="float-input peer"
          />
          <label for="modal-password" class="float-label">Password</label>
        </div>
      </div>

      <template #footer>
        <UiButton variant="ghost" @click="showModal = false">
          {{ modalMode === 'view' ? 'Close' : 'Cancel' }}
        </UiButton>
        <UiButton v-if="modalMode !== 'view'" @click="handleModalSubmit">
          {{ modalMode === 'create' ? 'Create User' : 'Save Changes' }}
        </UiButton>
      </template>
    </UiModal>

    <!-- Delete confirm modal -->
    <UiModal v-model="showDeleteModal" title="Delete User" size="sm">
      <p class="text-sm text-gray-600">
        Are you sure you want to delete <span class="font-semibold">{{ deleteTarget?.name }}</span>?
        This action cannot be undone.
      </p>
      <template #footer>
        <UiButton variant="ghost" @click="showDeleteModal = false">Cancel</UiButton>
        <UiButton variant="danger" @click="handleDelete">Delete</UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
import type { User } from '~/types'

definePageMeta({ middleware: 'auth' })

// ── State ──────────────────────────────────────────
const search = ref('')
const roleFilter = ref('')
const statusFilter = ref('')
const currentPage = ref(1)
const perPage = 10

// ── Mock data (replace with API calls) ─────────────
interface UserRow extends User {
  active: boolean
}

const mockUsers = ref<UserRow[]>([
  { id: '1', name: 'Kwame Asante', email: 'k.asante@aau.org', role: 'admin', active: true, createdAt: '2025-01-15T10:00:00Z', updatedAt: '2025-06-01T10:00:00Z' },
  { id: '2', name: 'Amina Diallo', email: 'a.diallo@aau.org', role: 'moderator', active: true, createdAt: '2025-02-20T10:00:00Z', updatedAt: '2025-06-01T10:00:00Z' },
  { id: '3', name: 'Fatou Mbaye', email: 'f.mbaye@aau.org', role: 'user', active: true, createdAt: '2025-03-10T10:00:00Z', updatedAt: '2025-06-01T10:00:00Z' },
  { id: '4', name: 'Tendai Moyo', email: 't.moyo@aau.org', role: 'user', active: false, createdAt: '2025-04-05T10:00:00Z', updatedAt: '2025-06-01T10:00:00Z' },
  { id: '5', name: 'Chidi Okonkwo', email: 'c.okonkwo@aau.org', role: 'moderator', active: true, createdAt: '2025-05-12T10:00:00Z', updatedAt: '2025-06-01T10:00:00Z' },
  { id: '6', name: 'Aya Mensah', email: 'a.mensah@aau.org', role: 'user', active: true, createdAt: '2025-06-01T10:00:00Z', updatedAt: '2025-06-01T10:00:00Z' },
  { id: '7', name: 'Binta Traore', email: 'b.traore@aau.org', role: 'user', active: false, createdAt: '2025-07-18T10:00:00Z', updatedAt: '2025-07-18T10:00:00Z' },
  { id: '8', name: 'Kofi Adjei', email: 'k.adjei@aau.org', role: 'admin', active: true, createdAt: '2025-08-22T10:00:00Z', updatedAt: '2025-08-22T10:00:00Z' },
])

// ── Computed ───────────────────────────────────────
const filteredUsers = computed(() => {
  let result = mockUsers.value

  if (search.value) {
    const q = search.value.toLowerCase()
    result = result.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
  }

  if (roleFilter.value) {
    result = result.filter(u => u.role === roleFilter.value)
  }

  if (statusFilter.value) {
    const isActive = statusFilter.value === 'active'
    result = result.filter(u => u.active === isActive)
  }

  return result
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredUsers.value.length / perPage)))

// ── Helpers ────────────────────────────────────────
function roleBadgeColor(role: string): 'navy' | 'gold' | 'gray' {
  if (role === 'admin') return 'navy'
  if (role === 'moderator') return 'gold'
  return 'gray'
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// ── Modal state ────────────────────────────────────
const showModal = ref(false)
const modalMode = ref<'view' | 'edit' | 'create'>('view')
const modalForm = reactive({
  id: '',
  name: '',
  email: '',
  role: 'user' as string,
  password: '',
})

const modalTitle = computed(() => {
  if (modalMode.value === 'create') return 'Create User'
  if (modalMode.value === 'edit') return 'Edit User'
  return 'User Details'
})

function openCreateModal() {
  modalMode.value = 'create'
  Object.assign(modalForm, { id: '', name: '', email: '', role: 'user', password: '' })
  showModal.value = true
}

function viewUser(u: UserRow) {
  modalMode.value = 'view'
  Object.assign(modalForm, { id: u.id, name: u.name, email: u.email, role: u.role, password: '' })
  showModal.value = true
}

function editUser(u: UserRow) {
  modalMode.value = 'edit'
  Object.assign(modalForm, { id: u.id, name: u.name, email: u.email, role: u.role, password: '' })
  showModal.value = true
}

function handleModalSubmit() {
  // TODO: Replace with API call
  if (modalMode.value === 'create') {
    mockUsers.value.push({
      id: String(Date.now()),
      name: modalForm.name,
      email: modalForm.email,
      role: modalForm.role as UserRow['role'],
      active: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
  } else if (modalMode.value === 'edit') {
    const idx = mockUsers.value.findIndex(u => u.id === modalForm.id)
    if (idx !== -1) {
      mockUsers.value[idx] = {
        ...mockUsers.value[idx],
        name: modalForm.name,
        email: modalForm.email,
        role: modalForm.role as UserRow['role'],
        updatedAt: new Date().toISOString(),
      }
    }
  }
  showModal.value = false
}

// ── Delete ─────────────────────────────────────────
const showDeleteModal = ref(false)
const deleteTarget = ref<UserRow | null>(null)

function confirmDelete(u: UserRow) {
  deleteTarget.value = u
  showDeleteModal.value = true
}

function handleDelete() {
  if (deleteTarget.value) {
    // TODO: Replace with API call
    mockUsers.value = mockUsers.value.filter(u => u.id !== deleteTarget.value!.id)
  }
  showDeleteModal.value = false
  deleteTarget.value = null
}
</script>
