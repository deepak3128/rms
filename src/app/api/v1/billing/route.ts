import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

function generateInvoiceNumber(): string {
  const date = new Date()
  const y = date.getFullYear().toString().slice(-2)
  const m = (date.getMonth() + 1).toString().padStart(2, "0")
  const d = date.getDate().toString().padStart(2, "0")
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `INV-${y}${m}${d}-${rand}`
}

function calculateGST(price: number, gstRate: number) {
  const rate = gstRate / 100
  const cgst = +(price * (rate / 2)).toFixed(2)
  const sgst = +(price * (rate / 2)).toFixed(2)
  return { gstRate, cgst, sgst, totalTax: +(cgst + sgst).toFixed(2) }
}

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { orderId, discountType, discountValue, discountReason, manualItems, splitType, splitCount } = body

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { table: true },
    })
    if (!order) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 })
    }

    const orderItems = (order.items as Array<Record<string, unknown>>) || []
    const activeItems = orderItems.filter((i) => i.status !== "cancelled")

    const menuItemMap = new Map<string, number>()
    for (const item of activeItems) {
      const menuItemId = item.menuItemId as string
      if (!menuItemMap.has(menuItemId)) {
        menuItemMap.set(menuItemId, item.gstRate as number || 5)
      }
    }

    if (menuItemMap.size > 0) {
      const menuItems = await prisma.menuItem.findMany({
        where: { id: { in: Array.from(menuItemMap.keys()) } },
        select: { id: true, gstRate: true, hsnCode: true },
      })
      for (const mi of menuItems) {
        menuItemMap.set(mi.id, mi.gstRate)
      }
    }

    let subtotal = activeItems.reduce((sum, i) => sum + (i.totalPrice as number || 0), 0)

    if (manualItems) {
      for (const item of manualItems) {
        subtotal += item.price || 0
      }
    }

    let discountAmount = 0
    if (discountType === "percentage" && discountValue) {
      discountAmount = (subtotal * discountValue) / 100
    } else if (discountType === "flat" && discountValue) {
      discountAmount = Math.min(discountValue, subtotal)
    }

    const discountRatio = subtotal > 0 ? discountAmount / subtotal : 0

    const invoiceItems = activeItems.map((i) => {
      const itemTotal = i.totalPrice as number || 0
      const taxableValue = +(itemTotal - itemTotal * discountRatio).toFixed(2)
      const gstRate = menuItemMap.get(i.menuItemId as string) || 5
      const gst = calculateGST(taxableValue, gstRate)
      return {
        name: i.name as string,
        hsnCode: "00000000",
        quantity: i.quantity as number,
        unitPrice: i.unitPrice as number,
        taxableValue,
        gstRate: gst.gstRate,
        cgst: gst.cgst,
        sgst: gst.sgst,
        total: +(taxableValue + gst.totalTax).toFixed(2),
      }
    })

    const totalTax = invoiceItems.reduce((sum, i) => sum + i.cgst + i.sgst, 0)
    const grandTotal = +(subtotal - discountAmount + totalTax).toFixed(2)

    if (splitType && splitCount && splitCount > 1) {
      const splitAmount = +(grandTotal / splitCount).toFixed(2)
      const invoices = []

      for (let i = 0; i < splitCount; i++) {
        const isLast = i === splitCount - 1
        const splitTotal = isLast
          ? +(grandTotal - splitAmount * (splitCount - 1)).toFixed(2)
          : splitAmount

        const inv = await prisma.invoice.create({
          data: {
            invoiceNumber: generateInvoiceNumber(),
            orderId,
            gstin: "DEFAULTGSTIN001",
            items: invoiceItems,
            subtotal: +(subtotal / splitCount).toFixed(2),
            discount: +(discountAmount / splitCount).toFixed(2),
            totalTax: +(totalTax / splitCount).toFixed(2),
            grandTotal: splitTotal,
            restaurantId: "default",
          },
        })
        invoices.push(inv)
      }

      await prisma.order.update({
        where: { id: orderId },
        data: {
          status: "billed",
          discountAmount,
          discountReason: discountReason || null,
          taxAmount: totalTax,
          grandTotal,
        },
      })

      return NextResponse.json({ success: true, data: { invoices, splitCount, grandTotal } }, { status: 201 })
    }

    const invoice = await prisma.invoice.create({
      data: {
        invoiceNumber: generateInvoiceNumber(),
        orderId,
        gstin: "DEFAULTGSTIN001",
        items: invoiceItems,
        subtotal,
        discount: discountAmount,
        totalTax,
        grandTotal,
        restaurantId: "default",
      },
    })

    await prisma.order.update({
      where: { id: orderId },
      data: {
        status: "billed",
        discountAmount,
        discountReason: discountReason || null,
        taxAmount: totalTax,
        grandTotal,
      },
    })

    return NextResponse.json({ success: true, data: invoice }, { status: 201 })
  } catch (error) {
    console.error("Error generating bill:", error)
    return NextResponse.json({ success: false, error: "Failed to generate bill" }, { status: 500 })
  }
}
