import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const roleRoutes: Record<string, string[]> = {
  owner: ["/owner"],
  manager: ["/owner", "/cashier"],
  waiter: ["/waiter"],
  chef: ["/chef"],
  cashier: ["/cashier"],
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 30
const RATE_WINDOW = 10000

function getRateLimitKey(req: NextRequest): string {
  return req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown"
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  const clientIp = getRateLimitKey(req)
  const now = Date.now()
  const entry = rateLimitMap.get(clientIp)
  if (entry && now < entry.resetAt) {
    entry.count++
    if (entry.count > RATE_LIMIT) {
      return NextResponse.json(
        { success: false, error: "Too many requests, please slow down" },
        { status: 429, headers: { "Retry-After": "10" } }
      )
    }
  } else {
    rateLimitMap.set(clientIp, { count: 1, resetAt: now + RATE_WINDOW })
  }

  if (rateLimitMap.size > 10000) {
    const cutoff = now - RATE_WINDOW * 2
    for (const [key, val] of rateLimitMap) {
      if (val.resetAt < cutoff) rateLimitMap.delete(key)
    }
  }

  const sessionCookie = req.cookies.get("authjs.session-token")?.value
  const sessionSecureCookie = req.cookies.get("__Secure-authjs.session-token")?.value
  const hasSession = !!(sessionCookie || sessionSecureCookie)

  const isProtectedRoute =
    pathname.startsWith("/owner") ||
    pathname.startsWith("/waiter") ||
    pathname.startsWith("/chef") ||
    pathname.startsWith("/cashier") ||
    pathname.startsWith("/tables") ||
    pathname.startsWith("/inventory") ||
    pathname === "/menu" ||
    pathname === "/menu/"

  if (isProtectedRoute && !hasSession) {
    const loginUrl = new URL("/login", req.url)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  if ((pathname === "/login" || pathname === "/register") && hasSession) {
    return NextResponse.redirect(new URL("/waiter", req.url))
  }

  const response = NextResponse.next()

  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com https://js.stripe.com https://*.stripe.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://res.cloudinary.com https://*.stripe.com",
      "frame-src https://checkout.razorpay.com https://js.stripe.com https://*.stripe.com",
      "connect-src 'self' https://api.razorpay.com https://*.stripe.com",
      "font-src 'self'",
      "object-src 'none'",
    ].join("; ")
  )
  response.headers.set("X-Content-Type-Options", "nosniff")
  response.headers.set("X-Frame-Options", "DENY")
  response.headers.set("X-XSS-Protection", "1; mode=block")
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin")
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()")

  return response
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images|$).*)",
  ],
}
