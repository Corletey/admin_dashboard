/**
 * Language Translations Object
 * Centralized translations for all supported languages
 */

export const translations = {
  en: {
    language: 'Language',
    english: 'English',
    arabic: 'العربية',
    french: 'Français',
    portuguese: 'Português'
  },
  ar: {
    language: 'اللغة',
    english: 'English',
    arabic: 'العربية',
    french: 'Français',
    portuguese: 'Português'
  },
  fr: {
    language: 'Langue',
    english: 'English',
    arabic: 'العربية',
    french: 'Français',
    portuguese: 'Português'
  },
  pt: {
    language: 'Idioma',
    english: 'English',
    arabic: 'العربية',
    french: 'Français',
    portuguese: 'Português'
  }
} as const

export type LanguageCode = keyof typeof translations

/**
 * Get translation for current language
 */
export function getTranslation(key: keyof (typeof translations)[LanguageCode], lang?: LanguageCode) {
  const currentLang = lang || (process.client ? localStorage.getItem('language') || 'en' : 'en')
  return translations[currentLang as LanguageCode][key] || key
}

/**
 * Get all available languages with metadata
 */
export const LANGUAGES = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧'
  },
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    flag: '🇸🇦'
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷'
  },
  {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇵🇹'
  }
] as const
