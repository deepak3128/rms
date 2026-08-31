"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Crown, Users, Utensils, ChefHat, Receipt } from "lucide-react"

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
    { value: "owner", label: "Owner", icon: Crown, desc: "Full access to all modules", gradient: "from-purple-500 to-purple-600", border: "border-purple-200 dark:border-purple-800", bg: "bg-purple-50 dark:bg-purple-950/20" },
    { value: "manager", label: "Manager", icon: Users, desc: "Operations & staff management", gradient: "from-blue-500 to-blue-600", border: "border-blue-200 dark:border-blue-800", bg: "bg-blue-50 dark:bg-blue-950/20" },
    { value: "waiter", label: "Waiter", icon: Utensils, desc: "Order taking & table service", gradient: "from-orange-500 to-orange-600", border: "border-orange-200 dark:border-orange-800", bg: "bg-orange-50 dark:bg-orange-950/20" },
    { value: "chef", label: "Chef", icon: ChefHat, desc: "Kitchen display & prep tracking", gradient: "from-red-500 to-red-600", border: "border-red-200 dark:border-red-800", bg: "bg-red-50 dark:bg-red-950/20" },
    { value: "cashier", label: "Cashier", icon: Receipt, desc: "Billing & payment processing", gradient: "from-emerald-500 to-emerald-600", border: "border-emerald-200 dark:border-emerald-800", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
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

  // Food images placeholder URLs - using data URIs or neutral colors
  const foodImages = [
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=300&fit=crop",
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
        {/* Left Side - Form */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="w-full max-w-sm mx-auto lg:mx-0">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-12">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white font-bold">
                •
              </div>
              <span className="font-bold text-lg">D.CC</span>
            </div>

            {/* Greeting */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{getGreeting()}!</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Already have an account?{" "}
                <Link href="/login" className="text-orange-600 hover:text-orange-700 font-medium">
                  Sign in
                </Link>
              </p>
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-4 text-sm text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Type your full name"
                  required
                  className="h-11 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Type your email address"
                  required
                  className="h-11 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 9876543210"
                  required
                  className="h-11 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Type your password"
                    required
                    minLength={8}
                    className="h-11 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  I am a
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {roles.map((role) => {
                    const Icon = role.icon
                    const active = selectedRole === role.value
                    return (
                      <button
                        key={role.value}
                        type="button"
                        onClick={() => setSelectedRole(role.value)}
                        className={`relative overflow-hidden rounded-xl border-2 p-3 text-left transition-all ${
                          active
                            ? `${role.bg} ${role.border} ring-2 ring-offset-2 ring-purple-500`
                            : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700"
                        }`}
                      >
                        <div className={`absolute inset-0 opacity-0 ${active ? "opacity-10" : ""} bg-gradient-to-br ${role.gradient} transition-opacity`} />
                        <div className="relative flex items-start gap-2">
                          <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${role.gradient} text-white`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold">{role.label}</div>
                            <div className="text-xs text-muted-foreground">{role.desc}</div>
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Sign Up Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-slate-300 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-400 dark:hover:bg-slate-500 font-semibold rounded-lg mt-2"
              >
                {isLoading ? "Creating account..." : "Sign Up"}
              </Button>

              {/* Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                <span className="text-xs text-slate-500 dark:text-slate-400">or</span>
                <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
              </div>

              {/* OAuth Buttons */}
              <Button
                type="button"
                variant="outline"
                onClick={() => signIn("google", { redirectTo: "/" })}
                className="w-full h-11 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
              >
                <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => signIn("apple", { redirectTo: "/" })}
                className="w-full h-11 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
              >
                <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 13.5c0-.6-.1-1.2-.2-1.8h-4.85v3.4h3c-.15.9-.7 1.7-1.5 2.2v2.7h2.43c1.42-1.3 2.24-3.2 2.24-5.5z"/>
                  <path d="M12 17c1.1 0 2.1-.3 2.9-.9v-2.7h-5.9v2.8c.8.6 1.9.8 3 .8z"/>
                  <path d="M5.6 13.5h3.9v-3.4H5.6c-.15.6-.23 1.2-.23 1.8s.08 1.2.23 1.8z"/>
                </svg>
                Continue with Apple
              </Button>
            </form>

            {/* Footer Text */}
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-8 text-center">
              By clicking Sign up, you agree to accept Wiga's{" "}
              <Link href="#" className="underline hover:text-slate-700 dark:hover:text-slate-300">
                Terms of Service
              </Link>
            </p>
          </div>
        </div>

        {/* Right Side - Food Image Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-3 p-8 bg-slate-900 overflow-hidden">
          {foodImages.map((img, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={img}
                alt={`Food ${i + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
