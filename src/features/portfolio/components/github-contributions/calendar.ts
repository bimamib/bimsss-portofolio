import { eachDayOfInterval, formatISO, subYears } from "date-fns"

import type { Activity } from "@/features/portfolio/data/github-contributions"

const getDateKey = (date: Date) => formatISO(date, { representation: "date" })

/**
 * Expands the raw API response into one entry per day for the trailing year.
 *
 * This has to run on the server only. It reads `new Date()` and formats in the
 * local zone, so running it during render of a client component made the server
 * (UTC, at ISR build time) and the browser (visitor's zone, at hydration time)
 * disagree about which days the calendar covers - a hydration text mismatch
 * (React #418) whenever the cached HTML was a day old or the visitor was not on
 * UTC. Computing it once here and passing the result down keeps both sides
 * rendering from the same fixed array.
 */
export function getLastYearContributions(activities: Activity[]): Activity[] {
  const today = new Date()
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
