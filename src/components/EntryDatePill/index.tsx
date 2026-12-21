const datePillClassName =
  'mt-2 inline-flex w-fit rounded-full border border-border px-2 py-1 text-xs text-muted-text'

interface EntryDatePillProps {
  dateRange: string
}

export function EntryDatePill({ dateRange }: EntryDatePillProps) {
  return <span className={datePillClassName}>{dateRange}</span>
}
