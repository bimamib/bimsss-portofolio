export function getToday(timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date())
}
