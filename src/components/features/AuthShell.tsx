import Link from "next/link"
import { ArrowRight, ShieldCheck } from "lucide-react"

const IMAGE_URL =
  "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

type AuthShellProps = {
  children: React.ReactNode
  headline: string
  headlineAccent: string
  description: string
  ctaLabel: string
  ctaHref: string
}

export default function AuthShell({
  children,
  headline,
  headlineAccent,
  description,
  ctaLabel,
  ctaHref,
}: AuthShellProps) {
  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-[#FDF4EA] text-[#2F2A26] md:h-screen">
      {/* Organic divider: primary curve + subtle offset accent, joining at the bottom */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="auth-wave" clipPathUnits="objectBoundingBox">
            <path d="M0 0 H0.94 C0.97 0.12 0.98 0.24 0.95 0.36 C0.92 0.48 0.90 0.58 0.92 0.68 C0.95 0.78 0.96 0.86 0.93 0.94 C0.82 0.91 0.60 0.92 0.38 0.93 C0.23 0.93 0.10 0.88 0 0.80 Z" />
          </clipPath>
          <clipPath id="auth-edge" clipPathUnits="userSpaceOnUse">
            <path d="M1000 0 H940 C970 120 980 240 950 360 C920 480 900 580 920 680 C950 780 960 860 930 940 L1000 1000 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Second curved layer, offset from the primary cut and merging near the bottom */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-full w-full md:block md:w-[64%]"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="tf-accent" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C65A2A" />
            <stop offset="100%" stopColor="#F0B489" />
          </linearGradient>
        </defs>
        <path
          clipPath="url(#auth-edge)"
          d="M954 0 C984 120 994 240 954 360 C924 480 904 580 924 680 C954 780 964 860 934 940 C960 860 950 780 920 680 C900 580 920 480 950 360 C990 240 980 120 940 0 Z"
          fill="url(#tf-accent)"
          opacity="0.38"
        />
      </svg>

      {/* Subtle food-themed line art around the card (behind the form) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden text-[#A8431F] md:block">
        <svg className="absolute right-[18px] top-[105px] h-[92px] w-[92px] opacity-[0.16]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 47c0-16 14-28 32-28s32 12 32 28H18Z" />
          <path d="M15 51h70" />
          <path d="M13 61c0-5 4-9 9-9h56c5 0 9 4 9 9s-4 9-9 9H22c-5 0-9-4-9-9Z" />
          <path d="M18 75c3 8 13 13 32 13s29-5 32-13" />
          <path d="M31 34l6-4M50 30l4-5M69 36l6 3" />
        </svg>
        <svg className="absolute right-[58px] bottom-[130px] h-[86px] w-[86px] opacity-[0.14]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 44h48l-6 44H32l-6-44Z" />
          <path d="M27 44l4-11M41 44l2-17M57 44l-2-15M71 44l-4-11" />
          <path d="M32 55h36" />
        </svg>
        <svg className="absolute left-[calc(58%+12px)] top-[210px] h-[78px] w-[78px] opacity-[0.13]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 82C29 52 55 27 85 18" />
          <path d="M43 55c-15-2-23-12-23-25 15 0 25 9 27 21" />
          <path d="M59 38c-2-13 7-23 19-25 2 13-7 23-19 25" />
        </svg>
        <svg className="absolute right-[130px] top-[48px] h-12 w-12 opacity-[0.18]" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M12 40 34 18M24 46 46 24M38 50 58 30" />
        </svg>
      </div>

      {/* Small screens: photo banner above the card */}
      <div className="relative h-44 w-full shrink-0 overflow-hidden md:hidden">
        <img
          src={IMAGE_URL}
          alt="Restaurant food"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E0D07]/85 via-[#1E0D07]/35 to-transparent" />
        <div className="absolute left-5 top-5 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#B14A22] shadow-lg">
            <span className="block h-3 w-3 rounded-full border-[3px] border-white" />
          </div>
          <span className="font-display text-lg text-[#FBF3E9]">Tandoori Flame</span>
        </div>
      </div>

      {/* Desktop: dark photo panel */}
      <div
        className="absolute inset-y-0 left-0 hidden w-full bg-[#25110A] md:block md:w-[64%]"
        style={{ clipPath: "url(#auth-wave)" }}
      >
        {/* blurred continuation so the zoomed-out photo blends into the left edge */}
        <div
          aria-hidden="true"
          className="absolute inset-0 scale-110 blur-[28px] brightness-[0.55]"
          style={{
            backgroundImage: `url(${IMAGE_URL})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <img
          src={IMAGE_URL}
          alt="Restaurant food"
          className="absolute -top-[15%] left-0 h-[130%] w-full origin-right scale-[0.78] object-cover object-[center_45%] brightness-[1.08] saturate-[1.1] sepia-[0.06]"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[230px] w-24 bg-gradient-to-r from-[#180B06]/75 to-transparent"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(26,11,6,0.82) 0%, rgba(32,15,8,0.50) 24%, rgba(38,19,10,0.08) 54%, rgba(42,22,12,0.02) 100%), linear-gradient(180deg, rgba(20,8,4,0.14) 0%, transparent 30%, transparent 78%, rgba(20,8,4,0.16) 100%)",
          }}
        />

        <div className="relative z-10 flex h-full flex-col px-24 pt-12">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#B14A22] shadow-lg">
              <span className="block h-4 w-4 rounded-full border-[3px] border-white" />
            </div>
            <span className="font-display text-[22px] text-[#FBF3E9]">Tandoori Flame</span>
          </div>

          <div className="ml-[14px] mt-[62px] max-w-[780px]">
            <div className="-ml-[45px] mb-4 flex items-center gap-1.5 text-[#D97942]">
              <span className="h-9 w-1.5 rotate-[25deg] rounded-full bg-current" />
              <span className="h-7 w-1.5 rotate-[25deg] rounded-full bg-current" />
              <span className="h-5 w-1.5 rotate-[25deg] rounded-full bg-current" />
            </div>
            <h1 className="font-display whitespace-nowrap text-[clamp(2.75rem,3.55vw,4rem)] leading-[1.08] text-[#FFF8F0]">
              {headline}
              <br />
              <em className="text-[#D97942]">{headlineAccent}</em>
            </h1>
            <p className="mt-7 max-w-[450px] text-[17px] leading-[1.65] text-[#EADFD3]">{description}</p>
            <Link
              href={ctaHref}
              className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-gradient-to-r from-[#B4512A] to-[#9C3F1D] px-7 text-sm font-semibold text-white shadow-lg shadow-[#7A2F14]/25 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              {ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Layered footer waves: peach depth → burnt-orange band → warm cream */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-full"
        style={{ height: "clamp(180px, 30vh, 266px)" }}
        viewBox="0 0 1816 266"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="tf-cream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAE7D1" />
            <stop offset="100%" stopColor="#FDF4EA" />
          </linearGradient>
          <linearGradient id="tf-peach" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E9A67E" />
            <stop offset="55%" stopColor="#F4C9A7" />
            <stop offset="100%" stopColor="#FBE3C9" />
          </linearGradient>
          <linearGradient id="tf-orange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C85A2A" />
            <stop offset="100%" stopColor="#A8431F" />
          </linearGradient>
        </defs>
        <path
          d="M0 66 C120 66 210 120 320 182 C360 202 390 208 430 210 H1816 V266 H0 Z"
          fill="url(#tf-peach)"
          opacity="0.85"
        />
        <path
          d="M0 0 C120 0 210 66 320 182 C220 140 120 84 0 84 Z"
          fill="url(#tf-orange)"
          style={{ filter: "drop-shadow(0 6px 10px rgba(90,35,15,0.18))" }}
        />
        <path
          d="M0 90 C120 90 210 150 320 195 C360 207 390 210 430 210 H1816 V266 H0 Z"
          fill="url(#tf-cream)"
        />
      </svg>

      <footer className="absolute bottom-[14px] left-24 z-20 hidden items-center gap-3 text-[11px] text-[#6E6055] md:flex">
        <ShieldCheck className="h-4 w-4 text-[#B4512A]" />
        <span>Secure authentication</span>
        <span>•</span>
        <span>Your data stays protected</span>
        <span className="mx-1 h-3 w-px bg-[#D8CABC]" />
        <span>© 2026 Tandoori Flame</span>
      </footer>

      {/* Right: floating form card */}
      <div className="relative z-10 flex h-full items-center justify-center overflow-y-auto px-4 py-4 sm:px-8 md:ml-[58%] md:w-[42%] md:overflow-visible md:px-10">
        {children}
      </div>
    </main>
  )
}
