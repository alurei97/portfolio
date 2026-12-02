export type Locale = 'en' | 'es'

export const strings: Record<Locale, Record<string, string>> = {
  en: {
    'owner.name': 'Alejandro Luque Reigal',

    'theme.toggle': 'Switch to {theme} mode',

    'timeline.title': 'Quest log',
  },
  es: {
    'owner.name': 'Alejandro Luque Reigal',

    'theme.toggle': 'Cambiar a modo {theme}',

    'timeline.title': 'Registro de misiones',
  },
}