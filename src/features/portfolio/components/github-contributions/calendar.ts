import { eachDayOfInterval, formatISO, parseISO, subYears } from "date-fns"

import type { Activity } from "@/features/portfolio/data/github-contributions"
import { USER } from "@/features/portfolio/data/user"
import { getToday } from "@/utils/date"

const getDateKey = (date: Date) => formatISO(date, { representation: "date" })

/**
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

// import { eachDayOfInterval, format, subYears } from "date-fns"

// import type { Activity } from "@/features/portfolio/data/github-contributions"

// /**
//  * Returns today's date in the Asia/Jakarta timezone.
//  *
//  * The date is normalized to UTC midnight so calendar calculations
//  * remain consistent regardless of the server's local timezone.
//  */
// function getJakartaDate(): Date {
//   const parts = new Intl.DateTimeFormat("en-US", {
//     timeZone: "Asia/Jakarta",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   }).formatToParts(new Date())

//   const getPart = (type: string) =>
//     Number(parts.find((part) => part.type === type)?.value)

//   return new Date(
//     Date.UTC(getPart("year"), getPart("month") - 1, getPart("day"))
//   )
// }

// /**
//  * Expands the raw API response into one entry per day
//  * for the trailing year, ending on today's date in WIB.
//  *
//  * The calendar uses UTC date arithmetic internally so the
//  * result remains consistent regardless of the server timezone.
//  */
// export function getLastYearContributions(activities: Activity[]): Activity[] {
//   const today = getJakartaDate()

//   // Calculate the same calendar date one year earlier.
//   // date-fns automatically adjusts the day when the previous year
//   // has fewer days in the same month.
//   const start = subYears(today, 1)

//   // Create a lookup map for efficient access to contribution data by date.
//   const calendar = new Map(
//     (Array.isArray(activities) ? activities : []).map((activity) => [
//       activity.date,
//       activity,
//     ])
//   )

//   // Generate every calendar day from the starting date through today.
//   return eachDayOfInterval({
//     start,
//     end: today,
//   }).map((day) => {
//     // Format the date to match the API's YYYY-MM-DD date format.
//     const date = format(day, "yyyy-MM-dd")

//     // Use the API data when available, otherwise default to zero contributions.
//     return (
//       calendar.get(date) ?? {
//         date,
//         count: 0,
//         level: 0,
//       }
//     )
//   })
// }
