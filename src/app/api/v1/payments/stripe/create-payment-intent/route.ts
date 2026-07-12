import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

export async function POST(req: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { invoiceId } = await req.json()
    if (!invoiceId) {
      return NextResponse.json({ success: false, error: "invoiceId is required" }, { status: 400 })
    }

    const invoice = await prisma.invoice.findUnique({ where: { id: invoiceId } })
    if (!invoice) {
      return NextResponse.json({ success: false, error: "Invoice not found" }, { status: 404 })
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY
    if (!stripeKey) {
      return NextResponse.json({
        success: true,
        data: { mocked: true, clientSecret: "pi_mock_" + Date.now() + "_secret_mock" },
      })
    }

    const Stripe = require("stripe")
    const stripe = new Stripe(stripeKey)

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(invoice.grandTotal * 100),
      currency: "inr",
      metadata: { invoiceId, orderId: invoice.orderId },
    })

    return NextResponse.json({
      success: true,
      data: {
        mocked: false,
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
      },
    })
  } catch (error) {
    console.error("Error creating Stripe payment intent:", error)
    return NextResponse.json({ success: false, error: "Failed to create payment intent" }, { status: 500 })
  }
}
