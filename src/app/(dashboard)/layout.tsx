"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOut } from "next-auth/react"
import { LayoutDashboard, ShoppingCart, ChefHat, Receipt, LogOut, Bike, Utensils, Grid3X3, Notebook, Package, ChevronRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const roleLinks: Record<string, { href: string; label: string; icon: React.ReactNode }[]> = {
  owner: [
    { href: "/owner", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
    { href: "/tables", label: "Tables", icon: <Grid3X3 className="h-4 w-4" /> },
    { href: "/inventory", label: "Inventory", icon: <Package className="h-4 w-4" /> },
    { href: "/waiter", label: "Orders", icon: <ShoppingCart className="h-4 w-4" /> },
    { href: "/menu", label: "Menu", icon: <Notebook className="h-4 w-4" /> },
    { href: "/chef", label: "Kitchen", icon: <ChefHat className="h-4 w-4" /> },
    { href: "/cashier", label: "Billing", icon: <Receipt className="h-4 w-4" /> },
  ],
  manager: [
    { href: "/owner", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
    { href: "/tables", label: "Tables", icon: <Grid3X3 className="h-4 w-4" /> },
    { href: "/inventory", label: "Inventory", icon: <Package className="h-4 w-4" /> },
    { href: "/waiter", label: "Orders", icon: <ShoppingCart className="h-4 w-4" /> },
    { href: "/menu", label: "Menu", icon: <Notebook className="h-4 w-4" /> },
    { href: "/chef", label: "Kitchen", icon: <ChefHat className="h-4 w-4" /> },
    { href: "/cashier", label: "Billing", icon: <Receipt className="h-4 w-4" /> },
  ],
  waiter: [
    { href: "/waiter", label: "Orders", icon: <Utensils className="h-4 w-4" /> },
  ],
  chef: [
    { href: "/chef", label: "Kitchen", icon: <ChefHat className="h-4 w-4" /> },
  ],
  cashier: [
    { href: "/cashier", label: "Billing", icon: <Receipt className="h-4 w-4" /> },
  ],
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (!session?.user) return null

  const role = session.user.role as string
  const links = roleLinks[role] || []
  const initials = session.user.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(251,146,60,0.08),transparent_26%),linear-gradient(180deg,#f8fafc_0%,#f3f4f6_100%)] p-3 lg:p-4">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1600px] gap-4 lg:gap-5">
        <aside className="hidden w-72 shrink-0 flex-col overflow-hidden rounded-[28px] border border-white/70 bg-white/85 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur md:flex">
          <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-md shadow-orange-200">
                <Bike className="h-5 w-5" />
              </div>
              <div>
                <div className="text-lg font-semibold tracking-tight">Sweetco</div>
                <div className="text-xs text-muted-foreground">Restaurant OS</div>
              </div>
            </div>
            <Sparkles className="h-4 w-4 text-orange-500" />
          </div>

          <div className="flex-1 px-3 py-4">
            <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Main
            </div>
            <nav className="space-y-1.5">
              {links.map((link) => {
                const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-all",
                      active
                        ? "bg-slate-950 text-white shadow-lg shadow-slate-900/10"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className={cn("transition-colors", active ? "text-white" : "text-slate-400")}>{link.icon}</span>
                      {link.label}
                    </span>
                    <ChevronRight className={cn("h-4 w-4 transition-opacity", active ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="border-t border-slate-200/70 px-4 py-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-auto w-full justify-start gap-3 rounded-2xl px-3 py-3 hover:bg-slate-100">
                  <Avatar className="h-11 w-11 ring-2 ring-white shadow-sm">
                    <AvatarImage src={(session.user as { image?: string }).image || undefined} alt={session.user.name || "User"} />
                    <AvatarFallback className="bg-orange-100 text-orange-700">{initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-1 flex-col items-start text-left">
                    <span className="truncate text-sm font-semibold">{session.user.name}</span>
                    <span className="text-xs text-muted-foreground capitalize">{role}</span>
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{session.user.name}</span>
                    <span className="text-xs text-muted-foreground capitalize">{role}</span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/login" })}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-hidden rounded-[28px] border border-white/70 bg-white/75 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="h-full overflow-auto p-4 sm:p-6 lg:p-7">{children}</div>
        </main>
      </div>
    </div>
  )
}
