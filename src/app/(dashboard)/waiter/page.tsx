"use client"

import { useEffect, useState, useCallback } from "react"
import { api } from "@/lib/api"
import type { Order } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { formatDate, formatCurrency } from "@/lib/utils"
import { Bell, CheckCircle2, Clock3, Loader2, RefreshCcw, Search, Sparkles, XCircle } from "lucide-react"
import { toast } from "sonner"

const statusPills: Record<string, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  preparing: "border-orange-200 bg-orange-50 text-orange-700",
  ready: "border-emerald-200 bg-emerald-50 text-emerald-700",
  served: "border-slate-200 bg-slate-50 text-slate-700",
  billed: "border-blue-200 bg-blue-50 text-blue-700",
  cancelled: "border-rose-200 bg-rose-50 text-rose-700",
}

const statusLabels: Record<string, string> = {
  all: "All orders",
  pending: "Pending",
  preparing: "Preparing",
  ready: "Ready",
  served: "Served",
  billed: "Billed",
  cancelled: "Cancelled",
}

export default function WaiterPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [activeStatus, setActiveStatus] = useState("all")
  const [query, setQuery] = useState("")

  const fetchData = useCallback(async () => {
    try {
      const data = await api.get<Order[]>("/orders")
      setOrders(data)
    } catch (e) {
      console.error("Failed to load data", e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const initialLoad = window.setTimeout(() => {
      void fetchData()
    }, 0)
    const interval = setInterval(fetchData, 15000)
    return () => {
      window.clearTimeout(initialLoad)
      clearInterval(interval)
    }
  }, [fetchData])

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = activeStatus === "all" || order.status === activeStatus
    const search = query.trim().toLowerCase()
    const matchesQuery =
      search.length === 0 ||
      `#${order.orderNumber}`.toLowerCase().includes(search) ||
      String(order.tableNumber).includes(search) ||
      order.waiterName.toLowerCase().includes(search) ||
      order.items.some((item) => item.name.toLowerCase().includes(search))

    return matchesStatus && matchesQuery
  })

  async function updateOrderStatus(orderId: string, status: Order["status"]) {
    setSubmitting(true)
    try {
      await api.patch<Order>(`/orders/${orderId}`, { status })
      toast.success(`Order marked ${status}`)
      fetchData()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update order")
    } finally {
      setSubmitting(false)
    }
  }

  const topPicks = filteredOrders.slice(0, 8)

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" />
            Live order board
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Order List</h1>
          <p className="text-sm text-muted-foreground">Track tickets, filter by status, and push orders through the line.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden h-11 items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 shadow-sm sm:flex">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
              placeholder="Search orders, tables, items"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-full bg-white/85" onClick={fetchData}>
            <RefreshCcw className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-full bg-white/85">
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(statusLabels) as Array<keyof typeof statusLabels>).map((status) => {
            const active = activeStatus === status
            return (
              <button
                key={status}
                onClick={() => setActiveStatus(status)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? "border-slate-950 bg-slate-950 text-white shadow-lg shadow-slate-900/10"
                    : "border-slate-200 bg-white/85 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {statusLabels[status]}
              </button>
            )
          })}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {topPicks.map((order) => (
            <button
              key={order.id}
              onClick={() => setQuery(`#${order.orderNumber}`)}
              className={`shrink-0 rounded-xl border px-4 py-2 text-sm font-medium transition-all ${statusPills[order.status]} bg-white/85`}
            >
              #{order.orderNumber}
            </button>
          ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="flex min-h-80 items-center justify-center rounded-[28px] border border-dashed border-slate-200 bg-white/70 text-sm text-muted-foreground">
          No orders match the current filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredOrders.map((order) => {
            const primaryItem = order.items[0]
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)
            const initials = order.waiterName
              .split(" ")
              .map((part) => part[0])
              .join("")
              .toUpperCase()
              .slice(0, 2)

            return (
              <Card key={order.id} className="overflow-hidden border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg">Order #{order.orderNumber}</CardTitle>
                      <p className="mt-1 text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                    </div>
                    <Avatar className="h-11 w-11 ring-2 ring-white shadow-sm">
                      <AvatarFallback className="bg-amber-100 text-amber-700">{initials}</AvatarFallback>
                    </Avatar>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                    <div>
                      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Table</div>
                      <div className="text-sm font-semibold text-slate-950">{order.tableNumber}</div>
                    </div>
                    <Badge variant="outline" className={`rounded-full border px-3 py-1 capitalize ${statusPills[order.status]}`}>
                      {order.status}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    {order.items.slice(0, 2).map((item) => (
                      <div key={`${order.id}-${item.menuItemId}-${item.name}`} className="flex items-center gap-3 rounded-2xl border border-slate-100 px-3 py-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-amber-50 text-xs font-semibold text-orange-700">
                          {item.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-slate-950">{item.name}</div>
                          <div className="text-xs text-muted-foreground">Qty: {item.quantity}</div>
                        </div>
                        <div className="text-right text-sm font-semibold">{formatCurrency(item.unitPrice * item.quantity)}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
                    <div>
                      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Summary</div>
                      <div className="font-medium text-slate-950">{itemCount} items</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Total</div>
                      <div className="text-lg font-semibold text-slate-950">{formatCurrency(order.grandTotal)}</div>
                    </div>
                  </div>

                  {primaryItem?.specialInstructions && (
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                      {primaryItem.specialInstructions}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    {order.status === "pending" || order.status === "preparing" ? (
                      <>
                        <Button
                          className="flex-1 rounded-2xl"
                          onClick={() => updateOrderStatus(order.id, "preparing")}
                          disabled={submitting}
                        >
                          <CheckCircle2 className="mr-2 h-4 w-4" />
                          Accept
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-2xl"
                          onClick={() => updateOrderStatus(order.id, "cancelled")}
                          disabled={submitting}
                        >
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </Button>
                      </>
                    ) : order.status === "ready" ? (
                      <Button
                        className="w-full rounded-2xl bg-emerald-600 text-white hover:bg-emerald-500"
                        onClick={() => updateOrderStatus(order.id, "served")}
                        disabled={submitting}
                      >
                        <Clock3 className="mr-2 h-4 w-4" />
                        Mark Served
                      </Button>
                    ) : (
                      <div className="flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-muted-foreground">
                        Order is {order.status}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
