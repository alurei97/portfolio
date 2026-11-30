export type Locale = 'en' | 'es'

export const strings: Record<Locale, Record<string, string>> = {
  en: {
    'nav.about': 'About',
    'theme.toggle': 'Switch to {theme} mode',
  },
  es: {
    'nav.about': 'Sobre mí',
    'theme.toggle': 'Cambiar a modo {theme}',
  },
}