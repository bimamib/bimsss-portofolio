import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { getLastYearContributions } from "./calendar"

describe("getLastYearContributions", () => {
  beforeEach(() => {
    vi.stubEnv("TZ", "UTC")
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllEnvs()
  })

  it("includes today's contributions once the day starts in Jakarta", () => {
    vi.setSystemTime("2026-12-30T17:00:00Z")

    const days = getLastYearContributions([
      { date: "2026-12-31", count: 3, level: 2 },
    ])

    expect(days[0]?.date).toBe("2025-12-31")
    expect(days.at(-1)).toEqual({ date: "2026-12-31", count: 3, level: 2 })
  })

  it("does not include tomorrow before midnight in Jakarta", () => {
    vi.setSystemTime("2026-12-30T16:59:59Z")

    expect(getLastYearContributions([]).at(-1)?.date).toBe("2026-12-30")
  })
})
