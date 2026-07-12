import { describe, it, expect } from "vitest"
import { loginSchema, registerSchema, menuItemSchema, createOrderSchema, paymentSchema } from "@/lib/validations"

describe("loginSchema", () => {
  it("validates correct login data", () => {
    const result = loginSchema.safeParse({ email: "test@example.com", password: "password123" })
    expect(result.success).toBe(true)
  })

  it("rejects invalid email", () => {
    const result = loginSchema.safeParse({ email: "invalid", password: "password123" })
    expect(result.success).toBe(false)
  })

  it("rejects short password", () => {
    const result = loginSchema.safeParse({ email: "test@example.com", password: "12345" })
    expect(result.success).toBe(false)
  })
})

describe("registerSchema", () => {
  it("validates correct registration data", () => {
    const result = registerSchema.safeParse({
      name: "Test User",
      email: "test@example.com",
      phone: "+919876543210",
      password: "password123",
      role: "waiter",
    })
    expect(result.success).toBe(true)
  })

  it("rejects invalid role", () => {
    const result = registerSchema.safeParse({
      name: "Test User",
      email: "test@example.com",
      phone: "+919876543210",
      password: "password123",
      role: "admin",
    })
    expect(result.success).toBe(false)
  })
})

describe("menuItemSchema", () => {
  it("validates correct menu item data", () => {
    const result = menuItemSchema.safeParse({
      categoryId: "cat1",
      name: "Test Item",
      price: 100,
      gstRate: 5,
      hsnCode: "12345678",
      prepTimeMinutes: 10,
    })
    expect(result.success).toBe(true)
  })

  it("rejects missing required fields", () => {
    const result = menuItemSchema.safeParse({ name: "Test" })
    expect(result.success).toBe(false)
  })
})

describe("createOrderSchema", () => {
  it("validates correct order data", () => {
    const result = createOrderSchema.safeParse({
      tableId: "table1",
      items: [{ menuItemId: "item1", name: "Pizza", quantity: 2, unitPrice: 200 }],
    })
    expect(result.success).toBe(true)
  })

  it("rejects empty items", () => {
    const result = createOrderSchema.safeParse({ tableId: "table1", items: [] })
    expect(result.success).toBe(false)
  })
})

describe("paymentSchema", () => {
  it("validates correct payment data", () => {
    const result = paymentSchema.safeParse({
      orderId: "order1",
      amount: 500,
      method: "cash",
    })
    expect(result.success).toBe(true)
  })

  it("rejects invalid method", () => {
    const result = paymentSchema.safeParse({
      orderId: "order1",
      amount: 500,
      method: "bitcoin",
    })
    expect(result.success).toBe(false)
  })
})
