"use client"

import { useEffect, useState, useCallback } from "react"
import { api } from "@/lib/api"
import type { DashboardKPI, DashboardChart, Order } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { formatDate, inr } from "@/lib/utils"
import { Bell, ChevronUp, Clock3, IndianRupee, Loader2, Package, Search, ShoppingCart, Sparkles, TrendingDown, TrendingUp, Users } from "lucide-react"

export default function OwnerDashboard() {
  const [kpis, setKpis] = useState<DashboardKPI | null>(null)
  const [charts, setCharts] = useState<DashboardChart | null>(null)
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  const fetchAnalytics = useCallback(async () => {
    try {
      let url = "/analytics"
      const params = new URLSearchParams()
      if (dateFrom) params.set("from", dateFrom)
      if (dateTo) params.set("to", dateTo)
      const qs = params.toString()
      if (qs) url += "?" + qs

      const [data, orders] = await Promise.all([
        api.get<{ kpis: DashboardKPI; charts: DashboardChart }>(url).catch(() => null),
        api.get<Order[]>("/orders").catch(() => null),
      ])
      if (data) {
        setKpis(data.kpis)
        setCharts(data.charts)
      }
      if (orders) {
        setRecentOrders(orders.slice(0, 6))
      }
    } catch (e) {
      console.error("Failed to fetch analytics", e)
    } finally {
      setLoading(false)
    }
  }, [dateFrom, dateTo])

  useEffect(() => {
    const initialLoad = window.setTimeout(() => {
      void fetchAnalytics()
    }, 0)
    const interval = setInterval(fetchAnalytics, 30000)
    return () => {
      window.clearTimeout(initialLoad)
      clearInterval(interval)
    }
  }, [fetchAnalytics])

  if (loading || !kpis) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const revenueChange = kpis.yesterdayRevenue > 0
    ? ((kpis.todayRevenue - kpis.yesterdayRevenue) / kpis.yesterdayRevenue * 100).toFixed(1)
    : "0"

  const kpiCards = [
    {
      title: "Today's Revenue",
      value: inr(kpis.todayRevenue),
      change: `${revenueChange}%`,
      icon: IndianRupee,
      positive: Number(revenueChange) >= 0,
    },
    {
      title: "Active Orders",
      value: String(kpis.activeOrders),
      change: "In progress",
      icon: ShoppingCart,
      positive: true,
    },
    {
      title: "Tables Occupied",
      value: `${kpis.tablesOccupied} / ${kpis.totalTables}`,
      change: `${kpis.totalTables > 0 ? Math.round((kpis.tablesOccupied / kpis.totalTables) * 100) : 0}%`,
      icon: Users,
      positive: kpis.tablesOccupied > 0,
    },
    {
      title: "Low Stock Items",
      value: String(kpis.lowStockItems),
      change: kpis.lowStockItems > 0 ? "Needs attention" : "All stocked",
      icon: Package,
      positive: kpis.lowStockItems === 0,
    },
  ]

  const trendMax = Math.max(...(charts?.revenueTrend.map((point) => point.revenue) || [1]), 1)
  const bestSellers = charts?.bestSellingItems?.slice(0, 4) || []
  const statusBreakdown = charts?.orderStatusBreakdown || []
  const paymentMix = kpis.activeOrders + kpis.tablesOccupied + kpis.lowStockItems

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
            <Sparkles className="h-3.5 w-3.5" />
            Overview
          </div>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Live operations and revenue in one place.</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="text-xs h-9 w-36"
            />
            <span className="text-xs text-muted-foreground">to</span>
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="text-xs h-9 w-36"
            />
          </div>
          <div className="flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 shadow-sm">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
              placeholder="Search orders, tables, items"
            />
          </div>
          <Button variant="outline" size="icon" className="h-11 w-11 rounded-full bg-white/85">
            <Bell className="h-4 w-4" />
          </Button>
          <Avatar className="h-11 w-11 ring-2 ring-white shadow-sm">
            <AvatarFallback className="bg-amber-100 text-amber-700">RS</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((kpi) => (
          <Card
            key={kpi.title}
            className="border-white/70 bg-white/90 shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
          >
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <div className="rounded-full bg-slate-950/5 p-2 text-slate-700">
                <kpi.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                {kpi.positive ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                {kpi.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_0.85fr]">
        <Card className="overflow-hidden border-white/70 bg-gradient-to-br from-white via-white to-orange-50/70 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Revenue Trend</CardTitle>
              <p className="text-sm text-muted-foreground">Last 7 days, weighted against the best day.</p>
            </div>
            <Badge variant="outline" className="gap-1 rounded-full bg-white/80 px-3 py-1">
              <ChevronUp className="h-3 w-3 text-emerald-500" />
              Trend up
            </Badge>
          </CardHeader>
          <CardContent>
            {charts?.revenueTrend && charts.revenueTrend.length > 0 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-7 items-end gap-3">
                  {charts.revenueTrend.map((point) => (
                    <div key={point.date} className="flex flex-col items-center gap-2">
                      <div className="flex h-40 w-full items-end rounded-3xl bg-white/70 px-2 py-2 shadow-inner">
                        <div
                          className="w-full rounded-2xl bg-gradient-to-t from-orange-500 via-orange-400 to-amber-300 shadow-[0_10px_20px_rgba(249,115,22,0.25)] transition-all"
                          style={{ height: `${Math.max(14, (point.revenue / trendMax) * 100)}%` }}
                        />
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-medium text-slate-600">
                          {new Date(point.date).toLocaleDateString("en-IN", { weekday: "short" })}
                        </div>
                        <div className="text-xs text-muted-foreground">{inr(point.revenue)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex h-56 items-center justify-center rounded-3xl border border-dashed bg-white/70 text-sm text-muted-foreground">
                No data yet
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">POS Overview</CardTitle>
              <p className="text-sm text-muted-foreground">Orders, tables, and staff on duty.</p>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-full bg-[conic-gradient(from_180deg,_rgba(249,115,22,0.95),_rgba(251,191,36,0.8),_rgba(244,114,182,0.7),_rgba(249,115,22,0.95))] p-3">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white text-center shadow-inner">
                <div className="text-3xl font-semibold tracking-tight">{inr(kpis.todayRevenue)}</div>
                <div className="text-xs text-muted-foreground">Today revenue</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-slate-50 p-3">
                <div className="text-lg font-semibold">{kpis.activeOrders}</div>
                <div className="text-xs text-muted-foreground">Active</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <div className="text-lg font-semibold">{kpis.tablesOccupied}</div>
                <div className="text-xs text-muted-foreground">Tables</div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <div className="text-lg font-semibold">{kpis.staffOnDuty}</div>
                <div className="text-xs text-muted-foreground">Staff</div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm">
              <span className="font-medium text-orange-900">Low stock items</span>
              <span className="font-semibold text-orange-700">{kpis.lowStockItems}</span>
            </div>

            <Button className="w-full rounded-2xl bg-slate-950 text-white hover:bg-slate-800">
              View details
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Recent Orders</CardTitle>
              <p className="text-sm text-muted-foreground">Latest tickets from the floor.</p>
            </div>
            <Badge variant="outline" className="rounded-full px-3 py-1">
              {recentOrders.length} shown
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-3xl border border-slate-200">
              <div className="grid grid-cols-[0.7fr_1.2fr_0.9fr_0.9fr] gap-3 border-b bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <div>Order</div>
                <div>Table</div>
                <div>Time</div>
                <div>Status</div>
              </div>
              <div className="divide-y">
                {recentOrders.map((order) => (
                  <div key={order.id} className="grid grid-cols-[0.7fr_1.2fr_0.9fr_0.9fr] items-center gap-3 px-4 py-4 text-sm">
                    <div className="font-semibold">#{order.orderNumber}</div>
                    <div className="text-muted-foreground">Table {order.tableNumber}</div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock3 className="h-3.5 w-3.5" />
                      {formatDate(order.createdAt)}
                    </div>
                    <Badge
                      variant="outline"
                      className="w-fit rounded-full capitalize"
                    >
                      {order.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
            <CardHeader>
              <CardTitle className="text-base">Top Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {bestSellers.length > 0 ? bestSellers.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-700">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-muted-foreground">Best seller</div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold">{item.quantity}</div>
                </div>
              )) : (
                <div className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
                  No top item data yet
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-white/70 bg-white/90 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
            <CardHeader>
              <CardTitle className="text-base">Order Mix</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {statusBreakdown.length > 0 ? statusBreakdown.map((status) => (
                <div key={status.status} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="capitalize text-muted-foreground">{status.status}</span>
                    <span className="font-medium">{status.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                      style={{ width: `${Math.max(8, (status.count / Math.max(paymentMix, 1)) * 100)}%` }}
                    />
                  </div>
                </div>
              )) : (
                <div className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
                  No order mix data yet
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
