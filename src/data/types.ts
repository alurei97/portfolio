import type { Locale } from '../i18n/strings'

export type L10n = Record<Locale, string>
export type L10nList = Record<Locale, string[]>

export type EntryType = 'campaign' | 'sidequest' | 'training'
export type Status = 'done' | 'ongoing' | 'planned'

export interface Entry {
  /** Used in the URL hash (#id): letters, digits and hyphens only. */
  id: string
  type: EntryType
  status: Status
  title: L10n
  /** Short card title. Use "\n" for an intentional line break. */
  cardTitle?: L10n
  org?: L10n
  /** 'YYYY-MM'. Omit for planned entries. */
  start?: string
  /** 'YYYY-MM'. Omit when ongoing or planned. */
  end?: string
  /** Nerd line: quest-style, shown on cards, rows and in the detail view. */
  tagline: L10n
  /** Serious line: plain one-liner, shown in the detail view (italic, soft blue). */
  summary: L10n
  /** Short description shown on tall timeline cards and list rows. */
  cardSummary?: L10n
  highlights: L10nList
  tech: { legendary: string[]; common: string[] }
  links?: {
    playStore?: string
    appStore?: string
    github?: string
    demo?: string
  }
  screenshots?: { src: string; alt: L10n; w: number; h: number }[]
}

export interface About {
  name: L10n
  role: L10n
  bioShort: L10n
  bioLong: L10n
  stack: { main: string[]; also: string[]; learning: string[] }
  contact: {
    email: { user: string; domain: string }
    cv: Record<Locale, string>
    github: string
    linkedin: string
  }
}
