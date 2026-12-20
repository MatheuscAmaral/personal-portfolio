import { initReactI18next } from 'react-i18next'
import i18n from 'i18next'
import pt from '../public/locales/pt/translation.json'
import en from '../public/locales/en/translation.json'

export const LANGUAGES = ['pt', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

const STORAGE_KEY = 'lang'

const isLanguage = (value: string | null): value is Language =>
  LANGUAGES.includes(value as Language)

const detectLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLanguage(saved)) return saved
  } catch {
    // storage unavailable: fall back to the browser language
  }
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt'
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      pt: { translation: pt },
      en: { translation: en },
    },
    lng: detectLanguage(),
    fallbackLng: 'pt',
    interpolation: { escapeValue: false },
  })

const syncDocumentLang = (lng: string) => {
  document.documentElement.lang = lng === 'pt' ? 'pt-BR' : 'en'
}
syncDocumentLang(i18n.language)

i18n.on('languageChanged', (lng) => {
  syncDocumentLang(lng)
  try {
    localStorage.setItem(STORAGE_KEY, lng)
  } catch {
    // storage unavailable: the choice lasts only for this visit
  }
})

export default i18n
