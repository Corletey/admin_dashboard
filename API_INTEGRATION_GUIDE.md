# AAU Admin Dashboard - Frontend Setup Guide

## 🎨 Brand Colors

- **Primary (Navy)**: `#272b58`
- **Secondary (Gold)**: `#d4af37`

These colors are configured in Tailwind CSS and can be used with the `aau-navy` and `aau-gold` classes.

## 📁 Project Structure

```
├── app/                    # App entry point
├── assets/                 # Images, fonts, etc.
├── components/             # Reusable Vue components
├── composables/            # Vue composables (reusable logic)
├── constants/              # Global constants
│   ├── api.ts             # API endpoints (update with backend team)
│   ├── api-config.ts      # API configuration
│   ├── colors.ts          # Brand colors
│   └── env.ts             # Environment configuration
├── layouts/               # Page layouts
├── middleware/            # Client-side middleware
├── pages/                 # Nuxt pages (auto-routes)
├── plugins/               # Nuxt plugins
├── public/                # Static files
├── stores/                # Pinia state stores
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions
```

## 🔌 Backend API Integration

### 1. Update API Endpoints

Provided API endpoints are added to [`constants/api.ts`](constants/api.ts):

```typescript
export const API_ENDPOINTS = {
  YOUR_RESOURCE: {
    GET_ALL: {
      method: 'GET',
      path: '/your-resource'
    },
    GET_BY_ID: {
      method: 'GET',
      path: '/your-resource/:id'
    }
    // ... more endpoints
  }
}
```

### 2. Using API Endpoints in Components

#### Using the `useApi` composable:

```vue
<script setup lang="ts">
const { data, pending, error } = useApi('/users')
</script>

<template>
  <div v-if="pending">Loading...</div>
  <div v-else-if="error">{{ error }}</div>
  <div v-else>
    <pre>{{ data }}</pre>
  </div>
</template>
```

#### Using the `$fetch` utility directly:

```typescript
// GET request
const response = await $fetch('/users?page=1&limit=10')

// POST request
const response = await $fetch('/users', {
  method: 'POST',
  body: JSON.stringify({ name: 'John', email: 'john@example.com' })
})

// With query parameters
import { buildUrl } from '~/utils'
const response = await $fetch(buildUrl('/users', { page: 1, limit: 10 }))
```

### 3. Setting the API Base URL

Update the `.env` file with your backend URL:

```env
NUXT_PUBLIC_API_BASE_URL=https://your-backend-api.com
```

For development:
```env
NUXT_PUBLIC_API_BASE_URL=http://localhost:5000
```

## 🔐 Authentication

The app includes built-in authentication management via Pinia store:

### Login:

```typescript
const { login } = useAuth()

const result = await login('email@example.com', 'password')
if (result.success) {
  // User logged in successfully
  await navigateTo('/dashboard')
}
```

### Logout:

```typescript
const { logout } = useAuth()
await logout()
```

### Check Authentication:

```typescript
const { user, isAuthenticated } = useAuth()

console.log(user.value)              // Get current user
console.log(isAuthenticated.value)   // Check if authenticated
```

## 🎨 Using Components

### Button Component

```vue
<template>
  <Button variant="primary" size="md" @click="handleClick">
    Click me
  </Button>
</template>

<script setup lang="ts">
const handleClick = () => {
  console.log('Button clicked')
}
</script>
```

**Variants**: `primary` | `secondary` | `danger`  
**Sizes**: `sm` | `md` | `lg`

### Card Component

```vue
<template>
  <Card title="My Card">
    <p>Card content goes here</p>
  </Card>
</template>
```

## 📦 Dependencies

- **Nuxt 4**: Meta-framework for Vue
- **Vue 3**: Progressive JavaScript framework
- **Pinia**: State management
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe JavaScript

## 🚀 Running the App

### Development:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build:

```bash
npm run build
npm run preview
```

### Type checking:

```bash
npm run type-check
```

### Linting:

```bash
npm run lint
```

## 📝 Best Practices

1. **Always use composables** for reusable logic
2. **Keep components small and focused** on a single responsibility
3. **Use TypeScript** for type safety
4. **Store global state in Pinia** stores
5. **Use constants** for configuration values
6. **Handle errors gracefully** in API calls
7. **Follow the folder structure** for scalability

## 🔗 Environment Variables

Create a `.env.local` file (not committed to git):

```env
NUXT_PUBLIC_API_BASE_URL=http://localhost:5000
NUXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📚 Additional Resources

- [Nuxt Documentation](https://nuxt.com)
- [Vue 3 Documentation](https://vuejs.org)
- [Pinia Documentation](https://pinia.vuejs.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [TypeScript Documentation](https://www.typescriptlang.org)
