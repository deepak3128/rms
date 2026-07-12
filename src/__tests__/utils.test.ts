import { describe, it, expect } from "vitest"
import { inr, formatCurrency, formatDate, cn, generateIdempotencyKey, apiSuccess, apiError } from "@/lib/utils"

describe("inr", () => {
  it("formats numbers as INR currency", () => {
    expect(inr(100)).toContain("100")
    expect(inr(1000)).toContain("1,000")
  })

  it("handles zero", () => {
    expect(inr(0)).toContain("0")
  })
})

describe("formatCurrency", () => {
  it("formats as INR currency", () => {
    const result = formatCurrency(500.5)
    expect(result).toContain("500")
  })
})

describe("formatDate", () => {
  it("formats a date string", () => {
    const result = formatDate(new Date("2025-01-15T10:30:00"))
    expect(result).toContain("2025")
  })
})

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar")
  })

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible")
  })
})

describe("generateIdempotencyKey", () => {
  it("generates a non-empty string", () => {
    const key = generateIdempotencyKey()
    expect(key.length).toBeGreaterThan(0)
  })

  it("generates unique keys", () => {
    const key1 = generateIdempotencyKey()
    const key2 = generateIdempotencyKey()
    expect(key1).not.toBe(key2)
  })
})

describe("apiSuccess", () => {
  it("returns success response", () => {
    const result = apiSuccess({ id: "1" })
    expect(result.success).toBe(true)
    expect(result.data).toEqual({ id: "1" })
  })
})

describe("apiError", () => {
  it("returns error response", () => {
    const result = apiError("Something went wrong")
    expect(result.success).toBe(false)
    expect(result.error).toBe("Something went wrong")
  })
})
