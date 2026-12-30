import { eachDayOfInterval, formatISO, parseISO, subYears } from "date-fns"

import type { Activity } from "@/features/portfolio/data/github-contributions"
import { USER } from "@/features/portfolio/data/user"
import { getToday } from "@/utils/date"

const getDateKey = (date: Date) => formatISO(date, { representation: "date" })

/**
 * Expands the raw API response into one entry per day for the trailing year.
 *
 * Server only: it reads the current date, so running it in a client component
 * would cause a hydration mismatch whenever the cached HTML is a day old.
 */
export function getLastYearContributions(activities: Activity[]): Activity[] {
  const today = parseISO(getToday(USER.timeZone))
  const start = subYears(today, 1)
  const calendar = new Map(
    (Array.isArray(activities) ? activities : []).map((activity) => [
      activity.date,
      activity,
    ])
  )

  return eachDayOfInterval({ start, end: today }).map((day) => {
    const date = getDateKey(day)

    return (
      calendar.get(date) ?? {
        date,
        count: 0,
        level: 0,
      }
    )
  })
}
