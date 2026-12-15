import type { Entry } from '../data/types'
import type { Locale } from '../i18n/strings'

export const TIMELINE_MONTH_SCALE = 22
export const TIMELINE_MINIMUM_HEIGHT = 22
export const TIMELINE_CARD_GAP = 2

export function parseCardTitle(value: string): string {
  return value.replaceAll('\\n', '\n')
}

export function formatEntryDateRange(
  entry: Entry,
  locale: Locale,
  present: string,
): string | null {
  function formatMonth(month: string): string {
    const [year, monthNumber] = month.split('-').map(Number)
    return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(year, monthNumber - 1))
  }

  if (entry.status === 'planned') {
    return entry.start ? `${formatMonth(entry.start)} — ...` : null
  }
  if (entry.status === 'ongoing') {
    return entry.start ? `${formatMonth(entry.start)} — ${present}` : present
  }
  if (entry.start && entry.end) {
    return `${formatMonth(entry.start)} — ${formatMonth(entry.end)}`
  }
  return null
}

export interface LayoutLaneOptions {
  maxDate?: string
  today?: string
  scale?: number
  minimumHeight?: number
}

export interface TimelineLayoutItem {
  entry: Entry
  top: number
  height: number
  durationMonths: number
  subLane: number
  subLaneCount: number
}

export interface TimelineYear {
  year: number
  top: number
}

export interface TimelineRange {
  maxDate: string
  minDate: string
  height: number
  years: TimelineYear[]
}

interface LayoutInterval {
  entry: Entry
  start: number
  end: number
  top: number
  height: number
  subLane: number
  subLaneCount: number
}

function parseMonth(value: string): number {
  const match = /^(\d{4})-(\d{2})(?:-\d{2})?$/.exec(value)

  if (!match) {
    throw new Error(`Invalid month "${value}". Expected YYYY-MM.`)
  }

  const year = Number(match[1])
  const month = Number(match[2])

  if (month < 1 || month > 12) {
    throw new Error(`Invalid month "${value}". Expected YYYY-MM.`)
  }

  return year * 12 + month - 1
}

function toMonthValue(value: Date): string {
  const year = String(value.getFullYear())
  const month = String(value.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

export function monthsBetween(start: string, end: string): number {
  const startMonth = parseMonth(start)
  const endMonth = parseMonth(end)
  const duration = endMonth - startMonth + 1

  if (duration < 1) {
    throw new Error(
      `End month "${end}" cannot be before start month "${start}".`,
    )
  }

  return duration
}

function getEntryEnd(entry: Entry, today: string): number {
  if (entry.status === 'ongoing') {
    return parseMonth(today)
  }

  if (entry.status === 'planned') {
    return entry.start ? parseMonth(entry.start) : parseMonth(today)
  }

  if (!entry.end) {
    throw new Error(`Done entry "${entry.id}" must have an end month.`)
  }

  return parseMonth(entry.end)
}

function getEntryStart(entry: Entry, today: string): number {
  if (!entry.start) {
    if (entry.status === 'planned') {
      return parseMonth(today)
    }

    throw new Error(`Entry "${entry.id}" must have a start month.`)
  }

  return parseMonth(entry.start)
}

function getLatestDate(entries: Entry[], today: string): number {
  let latest = parseMonth(today)

  for (const entry of entries) {
    const start = getEntryStart(entry, today)
    const end = getEntryEnd(entry, today)
    latest = Math.max(latest, start, end)
  }

  return latest
}

function formatMonth(month: number): string {
  const year = Math.floor(month / 12)
  const monthOfYear = (month % 12) + 1
  return `${String(year)}-${String(monthOfYear).padStart(2, '0')}`
}

export function getTimelineRange(
  entries: Entry[],
  today = toMonthValue(new Date()),
): TimelineRange {
  const starts = entries.map((entry) => getEntryStart(entry, today))
  const ends = entries.map((entry) => getEntryEnd(entry, today))
  const todayMonth = parseMonth(today)
  const minimum = Math.min(todayMonth, ...starts)
  const maximum = Math.max(todayMonth, ...ends)
  const yearValues: TimelineYear[] = []

  for (
    let year = Math.floor(maximum / 12);
    year >= Math.floor(minimum / 12);
    year -= 1
  ) {
    const yearEnd = Math.min(maximum, year * 12 + 11)
    yearValues.push({
      year,
      top: (maximum - yearEnd) * TIMELINE_MONTH_SCALE,
    })
  }

  const height = Math.max(
    (maximum - minimum + 1) * TIMELINE_MONTH_SCALE,
    TIMELINE_MINIMUM_HEIGHT,
  )

  return {
    maxDate: formatMonth(maximum),
    minDate: formatMonth(minimum),
    height,
    years: yearValues,
  }
}

export function layoutLane(
  entries: Entry[],
  options: LayoutLaneOptions = {},
): TimelineLayoutItem[] {
  const today = options.today ?? toMonthValue(new Date())
  const scale = options.scale ?? TIMELINE_MONTH_SCALE
  const minimumHeight = options.minimumHeight ?? TIMELINE_MINIMUM_HEIGHT
  const latest = options.maxDate
    ? parseMonth(options.maxDate)
    : getLatestDate(entries, today)

  const intervals: LayoutInterval[] = entries.map((entry) => {
    const start = getEntryStart(entry, today)
    const end = getEntryEnd(entry, today)
    const duration = Math.max(1, end - start + 1)
    const top = (latest - end) * scale
    const height = Math.max(duration * scale, minimumHeight)

    return {
      entry,
      start,
      end,
      top,
      height,
      subLane: 0,
      subLaneCount: 1,
    }
  })

  intervals.sort(
    (a, b) =>
      a.start - b.start ||
      b.end - a.end ||
      a.entry.id.localeCompare(b.entry.id),
  )

  let componentStart = 0

  while (componentStart < intervals.length) {
    let componentEnd = componentStart + 1
    let componentLatestEnd = intervals[componentStart].end

    while (componentEnd < intervals.length) {
      const interval = intervals[componentEnd]
      if (interval.start > componentLatestEnd) {
        break
      }

      componentLatestEnd = Math.max(componentLatestEnd, interval.end)
      componentEnd += 1
    }

    const component = intervals.slice(componentStart, componentEnd)
    const laneEndMonths: number[] = []

    for (const interval of component) {
      let subLane = laneEndMonths.findIndex(
        (laneEnd) => laneEnd < interval.start,
      )
      if (subLane === -1) {
        subLane = laneEndMonths.length
      }

      interval.subLane = subLane
      laneEndMonths[subLane] = interval.end
    }

    const subLaneCount = laneEndMonths.length
    for (const interval of component) {
      interval.subLaneCount = subLaneCount
    }

    componentStart = componentEnd
  }

  return intervals
    .map((interval) => ({
      entry: interval.entry,
      top: interval.top,
      height: interval.height,
      durationMonths: Math.max(1, interval.end - interval.start + 1),
      subLane: interval.subLane,
      subLaneCount: interval.subLaneCount,
    }))
    .sort((a, b) => {
      const indexA = entries.indexOf(a.entry)
      const indexB = entries.indexOf(b.entry)
      return indexA - indexB
    })
}
