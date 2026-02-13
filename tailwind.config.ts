import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue'
  ],
  theme: {
    extend: {
      colors: {
        aau: {
          navy: '#272b58',
          gold: '#d4af37',
          blue: '#0898ec',
          'navy-light': '#3d4273',
          'navy-dark': '#1a1d3a',
          'gold-light': '#e5c158',
          'gold-dark': '#b8941e',
          'blue-light': '#e9f5fc',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      spacing: {
        safe: 'env(safe-area-inset-bottom)'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography')
  ]
} satisfies Config
