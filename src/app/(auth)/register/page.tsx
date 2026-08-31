"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, Lock, ShieldCheck, Crown, Users, Utensils, ChefHat, Receipt } from "lucide-react"

const IMAGE_URL =
  "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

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

  const roles = [
    { value: "owner", label: "Owner", icon: Crown, desc: "Full access to all modules" },
    { value: "manager", label: "Manager", icon: Users, desc: "Operations & staff management" },
    { value: "waiter", label: "Waiter", icon: Utensils, desc: "Order taking & table service" },
    { value: "chef", label: "Chef", icon: ChefHat, desc: "Kitchen display & prep tracking" },
    { value: "cashier", label: "Cashier", icon: Receipt, desc: "Billing & payment processing" },
  ]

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

  const inputClass =
    "w-full h-12 px-4 rounded-md font-sans text-[0.95rem] text-[oklch(0.18_0.015_55)] bg-[oklch(0.955_0.01_75)] border-[1.5px] border-[oklch(0.89_0.018_70)] outline-none transition-all placeholder:text-[oklch(0.62_0.015_55)] hover:border-[oklch(0.80_0.018_65)] focus:border-[oklch(0.52_0.11_38)] focus:bg-[oklch(0.985_0.006_75)] focus:shadow-[0_0_0_3px_rgba(178,90,50,0.12)]"

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2 bg-[oklch(0.965_0.008_75)]">
      {/* ── Left: Brand Panel ── */}
      <div className="relative hidden md:flex flex-col justify-end p-12 overflow-hidden bg-[oklch(0.28_0.12_25)]">
        {/* background image */}
        <img
          src={IMAGE_URL}
          alt="Restaurant food"
          className="absolute inset-0 w-full h-full object-cover object-center"
          aria-hidden="true"
        />
        {/* scrim overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.2 0.08 25 / 0.7) 0%, oklch(0.18 0.09 22 / 0.5) 35%, oklch(0.15 0.1 20 / 0.6) 65%, oklch(0.12 0.1 18 / 0.85) 100%), radial-gradient(ellipse 70% 50% at 25% 60%, oklch(0.5 0.16 40 / 0.3), transparent)",
          }}
        />

        {/* brand badge */}
        <div className="absolute top-10 left-12 z-[5] flex items-center gap-2.5">
          <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8">
            <rect width="32" height="32" rx="8" fill="oklch(0.95 0.02 50 / 0.15)" />
            <path
              d="M16 6c-2.5 0-4.5 1.5-5.5 3.5C9.5 11.5 9 14 10 16.5c1 2.5 3 4 6 4s5-1.5 6-4c1-2.5.5-5-0.5-7C20.5 7.5 18.5 6 16 6z"
              fill="oklch(0.92 0.08 50)"
              stroke="oklch(0.97 0.01 80)"
              strokeWidth="0.8"
            />
            <circle cx="16" cy="13" r="2" fill="oklch(0.65 0.16 40)" />
          </svg>
          <span className="font-[Fraunces,Georgia,serif] text-[1.15rem] font-medium text-[oklch(0.97_0.01_80)] tracking-[0.01em]">
            Tandoori Flame
          </span>
        </div>

        {/* brand content */}
        <div className="relative z-[5] max-w-md">
          <p className="font-[Fraunces,Georgia,serif] text-[clamp(2rem,3.2vw,2.75rem)] font-medium italic leading-[1.2] text-[oklch(0.98_0.005_80)] mb-4">
            Run your restaurant like a craft.
          </p>
          <p className="text-base leading-[1.65] text-[oklch(0.85_0.03_60)] max-w-[380px]">
            From kitchen to front-of-house, Tandoori Flame gives your team the tools to serve faster, waste less, and grow with confidence.
          </p>
          <div className="flex gap-8 mt-9 pt-7 border-t border-white/12">
            {[
              ["2,400+", "Restaurants"],
              ["98.7%", "Uptime"],
              ["4.9★", "Rating"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col gap-1">
                <strong className="text-[1.35rem] font-semibold text-[oklch(0.95_0.02_50)] tabular-nums">
                  {value}
                </strong>
                <span className="text-[0.8rem] uppercase tracking-[0.08em] text-[oklch(0.75_0.03_60)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right: Form Panel ── */}
      <div className="bg-[oklch(0.985_0.006_75)] overflow-y-auto h-screen">
        <div className="min-h-full flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[460px]">
          {/* mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 md:hidden">
            <div
              className="h-9 w-9 rounded-[10px] flex items-center justify-center text-white"
              style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 38), oklch(0.55 0.13 35))" }}
            >
              <Lock className="h-4 w-4" />
            </div>
            <span className="font-[Fraunces,Georgia,serif] text-[1.3rem] font-medium text-[oklch(0.18_0.015_55)]">
              Tandoori Flame
            </span>
          </div>

          {/* header */}
          <div className="mb-8 hidden md:block">
            <div className="flex items-center gap-2.5 mb-7">
              <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9">
                <defs>
                  <linearGradient id="signup-logo-grad" x1="0" y1="0" x2="36" y2="36">
                    <stop stopColor="oklch(0.48 0.12 38)" />
                    <stop offset="1" stopColor="oklch(0.55 0.13 35)" />
                  </linearGradient>
                </defs>
                <rect width="36" height="36" rx="10" fill="url(#signup-logo-grad)" />
                <path
                  d="M18 7c-2.8 0-5 1.7-6.2 4C10.6 13.2 10 16 11.2 18.8c1.2 2.8 3.4 4.5 6.8 4.5s5.6-1.7 6.8-4.5c1.2-2.8.6-5.6-.6-7.8C23 8.7 20.8 7 18 7z"
                  fill="oklch(0.97 0.01 80 / 0.9)"
                />
                <circle cx="18" cy="15" r="2.2" fill="url(#signup-logo-grad)" />
              </svg>
              <span className="font-[Fraunces,Georgia,serif] text-[1.3rem] font-medium text-[oklch(0.18_0.015_55)]">
                Tandoori Flame
              </span>
            </div>

            <Link
              href="/login"
              className="inline-flex items-center gap-1 text-[0.85rem] text-[oklch(0.58_0.015_55)] hover:text-[oklch(0.48_0.12_38)] transition-colors mb-6"
            >
              Already have an account?{" "}
              <strong className="font-medium text-[oklch(0.48_0.12_38)]">Sign in</strong>
            </Link>

            <h1 className="font-[Fraunces,Georgia,serif] text-[1.75rem] font-medium leading-[1.2] text-[oklch(0.18_0.015_55)] mb-2">
              {getGreeting()}!
            </h1>
            <p className="text-[0.95rem] leading-[1.5] text-[oklch(0.40_0.02_55)]">
              Create your account to start managing orders, inventory, and your team.
            </p>
          </div>

          {/* form */}
          <form onSubmit={onSubmit} className="space-y-4">
            {error && (
              <div className="rounded-md bg-[oklch(0.97_0.02_25_/_0.35)] p-4 text-sm text-[oklch(0.5_0.18_25)] border border-[oklch(0.9_0.05_25_/_0.4)]">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-[0.82rem] font-medium text-[oklch(0.40_0.02_55)] mb-[7px]">
                Name
              </label>
              <input
                id="name"
                name="name"
                placeholder="Type your full name"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-[0.82rem] font-medium text-[oklch(0.40_0.02_55)] mb-[7px]">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@restaurant.com"
                autoComplete="email"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-[0.82rem] font-medium text-[oklch(0.40_0.02_55)] mb-[7px]">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 9876543210"
                autoComplete="tel"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-[0.82rem] font-medium text-[oklch(0.40_0.02_55)] mb-[7px]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Type your password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className={inputClass + " pr-12"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-md text-[oklch(0.58_0.015_55)] hover:text-[oklch(0.40_0.02_55)] hover:bg-[oklch(0.93_0.012_65)] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
                </button>
              </div>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-[0.82rem] font-medium text-[oklch(0.40_0.02_55)] mb-2">
                I am a
              </label>
              <div className="grid grid-cols-2 gap-3">
                {roles.map((role) => {
                  const Icon = role.icon
                  const active = selectedRole === role.value
                  return (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setSelectedRole(role.value)}
                      className={`relative overflow-hidden rounded-md p-3 text-left transition-all border-[1.5px] ${
                        active
                          ? "border-[oklch(0.52_0.11_38)] bg-[oklch(0.955_0.03_38_/_0.25)] shadow-[0_0_0_3px_rgba(178,90,50,0.12)]"
                          : "border-[oklch(0.89_0.018_70)] bg-[oklch(0.985_0.006_75)] hover:bg-[oklch(0.955_0.01_75)]"
                      }`}
                    >
                      <div className="relative flex items-start gap-2.5">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white transition-colors ${
                            active ? "bg-[oklch(0.48_0.12_38)]" : "bg-[oklch(0.78_0.04_55)]"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className={`text-sm font-semibold ${active ? "text-[oklch(0.4_0.06_38)]" : "text-[oklch(0.18_0.015_55)]"}`}>
                            {role.label}
                          </div>
                          <div className="text-xs leading-snug text-[oklch(0.58_0.015_55)]">{role.desc}</div>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full h-[50px] mt-2 rounded-md font-semibold text-[0.95rem] text-[oklch(0.97_0.005_80)] shadow-[0_2px_8px_rgba(178,90,50,0.2)] transition-all hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(178,90,50,0.3)] active:translate-y-0 disabled:opacity-55 disabled:cursor-not-allowed disabled:shadow-none overflow-hidden"
              style={{ background: "linear-gradient(135deg, oklch(0.48 0.12 38), oklch(0.55 0.13 35))" }}
            >
              <span className="relative z-[1] flex items-center justify-center gap-2">
                {isLoading && (
                  <span className="h-[18px] w-[18px] border-2 border-white/30 border-t-white rounded-full animate-spin" />
                )}
                {isLoading ? "Creating account…" : "Sign Up"}
              </span>
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-[oklch(0.89_0.018_70)]" />
              <span className="text-[0.78rem] uppercase tracking-[0.06em] text-[oklch(0.58_0.015_55)] whitespace-nowrap">
                or continue with
              </span>
              <div className="flex-1 h-px bg-[oklch(0.89_0.018_70)]" />
            </div>

            {/* Social */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => signIn("google", { redirectTo: "/" })}
                className="flex-1 inline-flex items-center justify-center gap-2.5 h-12 px-4 rounded-md text-[0.88rem] font-medium text-[oklch(0.18_0.015_55)] bg-[oklch(0.985_0.006_75)] border-[1.5px] border-[oklch(0.89_0.018_70)] hover:bg-[oklch(0.955_0.01_75)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-all"
              >
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] flex-shrink-0">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => signIn("apple", { redirectTo: "/" })}
                className="flex-1 inline-flex items-center justify-center gap-2.5 h-12 px-4 rounded-md text-[0.88rem] font-medium text-[oklch(0.18_0.015_55)] bg-[oklch(0.985_0.006_75)] border-[1.5px] border-[oklch(0.89_0.018_70)] hover:bg-[oklch(0.955_0.01_75)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px] flex-shrink-0">
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                Apple
              </button>
            </div>

            {/* Security badge */}
            <div className="inline-flex items-center gap-1.5 mt-5 px-3 py-1.5 text-[0.72rem] text-[oklch(0.55_0.02_60)] bg-[oklch(0.96_0.008_80)] rounded-full border border-[oklch(0.92_0.01_80)]">
              <ShieldCheck className="h-3 w-3 text-[oklch(0.65_0.15_155)]" />
              256-bit SSL encrypted · SOC 2 compliant
            </div>

            {/* Footer */}
            <p className="mt-5 text-center text-[0.78rem] leading-[1.6] text-[oklch(0.58_0.015_55)]">
              By clicking Sign up, you agree to accept Tandoori Flame's{" "}
              <Link href="#" className="text-[oklch(0.40_0.02_55)] hover:text-[oklch(0.48_0.12_38)] transition-colors">
                Terms of Service
              </Link>
            </p>
          </form>
        </div>
      </div>
      </div>
    </div>
  )
}
