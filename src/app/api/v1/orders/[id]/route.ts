import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const order = await prisma.order.findUnique({ where: { id } })
    if (!order) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 })
    }
    return NextResponse.json({ success: true, data: order })
  } catch (error) {
    console.error("Error fetching order:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch order" }, { status: 500 })
  }
}

async function deductInventory(orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } })
  if (!order) return

  const items = (order.items as Array<Record<string, unknown>>) || []
  const servedItems = items.filter((i) => i.status !== "cancelled")

  for (const item of servedItems) {
    const menuItemId = item.menuItemId as string
    if (!menuItemId) continue

    const menuItem = await prisma.menuItem.findUnique({ where: { id: menuItemId } })
    if (!menuItem?.recipe) continue

    const recipe = menuItem.recipe as Array<{ ingredientId: string; quantity: number }>
    const quantity = (item.quantity as number) || 1

    for (const recipeItem of recipe) {
      if (!recipeItem.ingredientId || !recipeItem.quantity) continue

      const ingredient = await prisma.ingredient.findUnique({ where: { id: recipeItem.ingredientId } })
      if (!ingredient) continue

      const deduction = recipeItem.quantity * quantity

      await prisma.inventoryTransaction.create({
        data: {
          ingredientId: recipeItem.ingredientId,
          type: "deduction",
          quantity: -deduction,
          reason: `Auto-deduction for order #${order.orderNumber}`,
          orderId,
          restaurantId: "default",
        },
      })

      await prisma.ingredient.update({
        where: { id: recipeItem.ingredientId },
        data: { currentStock: Math.max(0, ingredient.currentStock - deduction) },
      })
    }
  }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const body = await req.json()
    const { status, paymentStatus, paymentMethod } = body

    const updateData: Record<string, unknown> = {}
    if (status) updateData.status = status
    if (paymentStatus) updateData.paymentStatus = paymentStatus
    if (paymentMethod) updateData.paymentMethod = paymentMethod

    const order = await prisma.order.update({
      where: { id },
      data: updateData,
    })

    if (status === "served" || status === "billed") {
      await deductInventory(id)
    }

    if (status === "cancelled" || status === "billed") {
      await prisma.table.updateMany({
        where: { currentOrderId: id },
        data: { status: "available", currentOrderId: null, occupancyStartedAt: null },
      })
    }

    return NextResponse.json({ success: true, data: order })
  } catch (error) {
    console.error("Error updating order:", error)
    return NextResponse.json({ success: false, error: "Failed to update order" }, { status: 500 })
  }
}
