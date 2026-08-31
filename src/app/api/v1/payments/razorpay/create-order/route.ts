import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { billId } = await req.json()
    if (!billId) {
      return NextResponse.json({ success: false, error: "billId is required" }, { status: 400 })
    }

    const invoice = await prisma.invoice.findUnique({ where: { id: billId } })
    if (!invoice) {
      return NextResponse.json({ success: false, error: "Invoice not found" }, { status: 404 })
    }

    const amountInPaise = Math.round(invoice.grandTotal * 100)

    const keyId = process.env.RAZORPAY_KEY_ID
    const keySecret = process.env.RAZORPAY_KEY_SECRET

    if (!keyId || !keySecret) {
      return NextResponse.json({ success: true, data: { mocked: true, orderId: "order_mock_" + Date.now(), keyId: "rzp_test_xxxxxxxxxxxx", amount: amountInPaise } })
    }

    const razorpayRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Basic " + Buffer.from(keyId + ":" + keySecret).toString("base64"),
      },
      body: JSON.stringify({
        amount: amountInPaise,
        currency: "INR",
        receipt: billId,
        notes: { invoiceId: billId },
      }),
    })

    if (!razorpayRes.ok) {
      const err = await razorpayRes.text()
      console.error("Razorpay API error:", err)
      return NextResponse.json({ success: false, error: "Razorpay order creation failed" }, { status: 502 })
    }

    const order = await razorpayRes.json()

    return NextResponse.json({
      success: true,
      data: {
        mocked: false,
        orderId: order.id,
        keyId,
        amount: order.amount,
        currency: order.currency,
      },
    })
  } catch (error) {
    console.error("Error creating Razorpay order:", error)
    return NextResponse.json({ success: false, error: "Failed to create Razorpay order" }, { status: 500 })
  }
}
