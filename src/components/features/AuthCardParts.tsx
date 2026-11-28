"use client"

import { signIn } from "next-auth/react"
import { Lock, Mail } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export function AuthLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#B14A22] shadow-md">
        <span className="block h-4 w-4 rounded-full border-[3px] border-white" />
      </div>
      <span className="font-display text-[22px] text-[#33261E]">Tandoori Flame</span>
    </div>
  )
}

export function OrDivider({ compact = false }: { compact?: boolean }) {
  void compact
  return (
    <div className="my-3 flex items-center gap-4">
      <div className="h-px flex-1 bg-[#EEE6DC]" />
      <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A3968A]">
        Or continue with
      </span>
      <div className="h-px flex-1 bg-[#EEE6DC]" />
    </div>
  )
}

export function SocialButtons({ compact = false }: { compact?: boolean }) {
  void compact
  return (
    <div className="grid grid-cols-2 gap-3">
      <button
        type="button"
        onClick={() => signIn("google", { redirectTo: "/" })}
        className="inline-flex h-10 items-center justify-center gap-2.5 rounded-xl border border-[#E9DFD3] bg-white text-[13px] font-medium text-[#4A423B] transition hover:bg-[#FAF6F0] hover:shadow-sm"
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0">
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
        className="inline-flex h-10 items-center justify-center gap-2.5 rounded-xl border border-[#E9DFD3] bg-white text-[13px] font-medium text-[#4A423B] transition hover:bg-[#FAF6F0] hover:shadow-sm"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px] shrink-0">
          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
        Apple
      </button>
    </div>
  )
}

type TextFieldProps = {
  name: string
  label: string
  placeholder: string
  type?: string
  autoComplete?: string
  icon: LucideIcon
  minLength?: number
  required?: boolean
  compact?: boolean
  rightSlot?: React.ReactNode
}

export function TextField({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  icon: Icon,
  minLength,
  required = true,
  compact = false,
  rightSlot,
}: TextFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className={`${compact ? "mb-1.5 text-[12px]" : "mb-2 text-[13px]"} block font-semibold text-[#4A423B]`}
      >
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#A89C90]" />
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          minLength={minLength}
          required={required}
          className={`${compact ? "h-[40px]" : "h-[44px]"} w-full rounded-xl border border-[#E9DFD3] bg-[#FAF6F0] pl-11 pr-11 text-[15px] text-[#2F2A26] outline-none transition placeholder:text-[#B4A99D] focus:border-[#B4512A] focus:bg-white focus:ring-4 focus:ring-[#B4512A]/10`}
        />
        {rightSlot}
      </div>
    </div>
  )
}

export { Lock, Mail }
