"use client"

import { useState } from "react"
import { signIn, getSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import AuthShell from "@/components/features/AuthShell"
import { AuthLogo, Lock, Mail, OrDivider, SocialButtons, TextField } from "@/components/features/AuthCardParts"

const roleRedirects: Record<string, string> = {
  owner: "/owner",
  manager: "/owner",
  waiter: "/waiter",
  chef: "/chef",
  cashier: "/cashier",
}

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError("Invalid email or password")
        return
      }

      const session = await getSession()
      const role = (session?.user?.role as string) || "waiter"
      router.push(roleRedirects[role] || "/waiter")
      router.refresh()
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthShell
      headline="Run your restaurant"
      headlineAccent="like a craft."
      description="From kitchen to front-of-house, Tandoori Flame gives your team the tools to serve faster, waste less, and grow with confidence."
      ctaLabel="Get Started"
      ctaHref="/register"
    >
      <div className="w-full max-w-[460px] rounded-[20px] bg-[#FDF8F1] px-7 py-5 shadow-[0_18px_50px_-24px_rgba(74,38,18,0.18)] sm:px-8 sm:py-5">
        <AuthLogo />

        <p className="mt-5 text-[13px] text-[#7A6F65]">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-semibold text-[#B4471F] hover:underline">
            Sign up
          </Link>
        </p>

        <div className="my-4 h-px bg-[#EEE6DC]" />

        <h2 className="font-display text-[28px] font-semibold leading-tight text-[#33261E]">Welcome back</h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#7A6F65]">
          Sign in to manage orders, inventory, and your team — all in one place.
        </p>

        <form onSubmit={onSubmit} className="mt-4">
          {error && (
            <div className="mb-5 rounded-xl border border-[#E9B7A6] bg-[#FEF2ED] p-3.5 text-[13px] text-[#A8431F]">
              {error}
            </div>
          )}

          <div className="space-y-3">
            <TextField
              name="email"
              label="Email address"
              type="email"
              placeholder="you@restaurant.com"
              autoComplete="email"
              icon={Mail}
            />

            <div>
              <TextField
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                icon={Lock}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#A3968A] transition hover:bg-[#F3E9DE] hover:text-[#5C5148]"
                  >
                    {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                  </button>
                }
              />
              <Link href="#" className="mt-2.5 inline-block text-[13px] font-semibold text-[#B4471F] hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B4512A] to-[#9C3F1D] text-[15px] font-semibold text-white shadow-md shadow-[#7A2F14]/15 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isLoading && (
                <span className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              {isLoading ? "Signing in…" : "Sign In"}
            </button>
          </div>
        </form>

        <OrDivider />
        <SocialButtons />
      </div>
    </AuthShell>
  )
}
