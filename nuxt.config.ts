// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // SPA mode — no SSR, generates a single index.html.
  // Required for GitHub Pages (static host, no Node server).
  ssr: false,

  // Global CSS
  css: ['~/assets/css/main.css'],

  // Nuxt modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxt/icon',
    '@nuxtjs/google-fonts',
  ],

  // Google Fonts — loads Inter properly
  googleFonts: {
    families: {
      Inter: [300, 400, 500, 600, 700],
    },
    display: 'swap',
  },

  // Tailwind CSS
  tailwindcss: {
    configPath: './tailwind.config.ts',
  },

  // Runtime config — values your frontend reads at runtime
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:5000',
      appUrl: process.env.NUXT_PUBLIC_APP_URL || 'http://localhost:3000',
      appName: 'AAU Admin Dashboard',
    },
  },

  // HTML head defaults
  app: {
    // baseURL is set to /admin_dashboard/ when deploying to GitHub Pages.
    // Locally it stays '/' (default). The CI workflow sets this env var.
    baseURL: process.env.NUXT_APP_BASE_URL || '/',

    head: {
      title: 'AAU Admin Dashboard',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Association of African Universities Admin Dashboard' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  // TypeScript
  typescript: {
    strict: true,
  },
})
