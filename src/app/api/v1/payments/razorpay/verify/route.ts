import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import crypto from "crypto"

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { billId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = await req.json()
    if (!billId || !razorpayPaymentId) {
      return NextResponse.json({ success: false, error: "billId and razorpayPaymentId are required" }, { status: 400 })
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (keySecret && razorpaySignature) {
      const expectedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(razorpayOrderId + "|" + razorpayPaymentId)
        .digest("hex")

      if (expectedSignature !== razorpaySignature) {
        return NextResponse.json({ success: false, error: "Invalid signature" }, { status: 400 })
      }
    }

    const invoice = await prisma.invoice.findUnique({ where: { id: billId } })
    if (!invoice) {
      return NextResponse.json({ success: false, error: "Invoice not found" }, { status: 404 })
    }

    const payment = await prisma.payment.create({
      data: {
        orderId: invoice.orderId,
        amount: invoice.grandTotal,
        method: "upi",
        status: "captured",
        gateway: "razorpay",
        gatewayOrderId: razorpayOrderId || null,
        gatewayTransactionId: razorpayPaymentId,
        isOffline: false,
        restaurantId: "default",
      },
    })

    await prisma.order.update({
      where: { id: invoice.orderId },
      data: {
        paymentStatus: "paid",
        paymentMethod: "razorpay",
        status: "billed",
      },
    })

    await prisma.table.updateMany({
      where: { currentOrderId: invoice.orderId },
      data: { status: "available", currentOrderId: null, occupancyStartedAt: null },
    })

    return NextResponse.json({ success: true, data: payment }, { status: 201 })
  } catch (error) {
    console.error("Error verifying Razorpay payment:", error)
    return NextResponse.json({ success: false, error: "Failed to verify payment" }, { status: 500 })
  }
}
