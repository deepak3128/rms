"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ChefHat, Crown, Eye, EyeOff, Receipt, Users, Utensils } from "lucide-react"
import AuthShell from "@/components/features/AuthShell"
import { AuthLogo, Lock, Mail, OrDivider, SocialButtons, TextField } from "@/components/features/AuthCardParts"

const roles = [
  { value: "owner", label: "Owner", icon: Crown, desc: "Full access to all modules" },
  { value: "manager", label: "Manager", icon: Users, desc: "Operations & staff management" },
  { value: "waiter", label: "Waiter", icon: Utensils, desc: "Order taking & table service" },
  { value: "chef", label: "Chef", icon: ChefHat, desc: "Kitchen display & prep tracking" },
  { value: "cashier", label: "Cashier", icon: Receipt, desc: "Billing & payment processing" },
]

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good Morning"
  if (hour < 17) return "Good Afternoon"
  if (hour < 21) return "Good Evening"
  return "Good Night"
}

export default function RegisterPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState("owner")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      password: formData.get("password") as string,
      role: selectedRole,
    }

    try {
      const res = await fetch("/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      const result = await res.json()

      if (!res.ok) {
        setError(result.error || "Registration failed")
        return
      }

      router.push("/login")
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthShell
      headline="Build your restaurant"
      headlineAccent="like a craft."
      description="Set up your menu, your team, and your floor in minutes. Tandoori Flame keeps every shift running smoothly."
      ctaLabel="Already have an account?"
      ctaHref="/login"
    >
      <div className="w-full max-w-[460px] rounded-[20px] bg-[#FDF8F1] px-7 py-5 shadow-[0_18px_50px_-24px_rgba(74,38,18,0.18)] sm:px-8 sm:py-4">
        <AuthLogo />

        <p className="mt-5 text-[13px] text-[#7A6F65]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#B4471F] hover:underline">
            Sign in
          </Link>
        </p>

        <div className="my-3 h-px bg-[#EEE6DC]" />

        <h2 className="font-display text-[28px] font-semibold leading-tight text-[#33261E]">Create your account</h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#7A6F65]">
          {getGreeting()}! Start managing orders, inventory, and your team — all in one place.
        </p>

        <form onSubmit={onSubmit} className="mt-4">
          {error && (
            <div className="mb-5 rounded-xl border border-[#E9B7A6] bg-[#FEF2ED] p-3.5 text-[13px] text-[#A8431F]">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <div>
              <label htmlFor="name" className="mb-1 block text-[12px] font-semibold text-[#4A423B]">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Type your full name"
                required
                className="h-[40px] w-full rounded-xl border border-[#E9DFD3] bg-[#FAF6F0] px-4 text-[15px] text-[#2F2A26] outline-none transition placeholder:text-[#B4A99D] focus:border-[#B4512A] focus:bg-white focus:ring-4 focus:ring-[#B4512A]/10"
              />
            </div>

            <TextField
              name="email"
              label="Email"
              type="email"
              placeholder="you@restaurant.com"
              autoComplete="email"
              icon={Mail}
              compact
            />

            <div>
              <label htmlFor="phone" className="mb-1 block text-[12px] font-semibold text-[#4A423B]">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 9876543210"
                autoComplete="tel"
                required
                className="h-[40px] w-full rounded-xl border border-[#E9DFD3] bg-[#FAF6F0] px-4 text-[15px] text-[#2F2A26] outline-none transition placeholder:text-[#B4A99D] focus:border-[#B4512A] focus:bg-white focus:ring-4 focus:ring-[#B4512A]/10"
              />
            </div>

            <TextField
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Type your password"
              autoComplete="new-password"
              minLength={8}
              icon={Lock}
              compact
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

            <div>
              <label className="mb-1 block text-[12px] font-semibold text-[#4A423B]">I am a</label>
              <div className="grid grid-cols-5 gap-1.5">
                {roles.map((role) => {
                  const Icon = role.icon
                  const active = selectedRole === role.value
                  return (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setSelectedRole(role.value)}
                      aria-pressed={active}
                      title={role.desc}
                      className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-1.5 transition ${
                        active
                          ? "border-[#B4512A] bg-[#FBF1E9] ring-2 ring-[#B4512A]/10"
                          : "border-[#E9DFD3] bg-white hover:bg-[#FAF6F0]"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${active ? "text-[#B4512A]" : "text-[#9C7C63]"}`} />
                      <span className="text-[10px] font-semibold leading-none text-[#3A332E]">{role.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-[40px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B4512A] to-[#9C3F1D] text-[15px] font-semibold text-white shadow-lg shadow-[#7A2F14]/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {isLoading && (
                <span className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              {isLoading ? "Creating account…" : "Sign Up"}
            </button>
          </div>
        </form>

        <OrDivider compact />
        <SocialButtons compact />
      </div>
    </AuthShell>
  )
}
