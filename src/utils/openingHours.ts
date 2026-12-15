// Opening hours: Mon-Sun 09:00-18:00 (Oct-Mar), 09:00-21:00 (Apr-Sep).
// Used to limit the reservation date and time pickers.

export const OPENING_TIME = '09:00'

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export function todayISO(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

/** Closing time for a YYYY-MM-DD date (falls back to the winter closing time). */
export function getClosingTime(date: string): string {
  const month = Number(date.split('-')[1])
  return month >= 4 && month <= 9 ? '21:00' : '18:00'
}
