"use client"

import { useEffect, useState, useCallback, useRef } from "react"
import { api } from "@/lib/api"
import type { Table as TableType, Order } from "@/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Loader2, Plus, MoreVertical } from "lucide-react"
import { toast } from "sonner"

const statusMeta: Record<string, { label: string; color: string; dotColor: string; bg: string }> = {
  available: { label: "Free", color: "text-emerald-600 dark:text-emerald-400", dotColor: "bg-emerald-500", bg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900" },
  occupied: { label: "Busy", color: "text-red-600 dark:text-red-400", dotColor: "bg-red-500", bg: "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900" },
  reserved: { label: "Reserved", color: "text-amber-600 dark:text-amber-400", dotColor: "bg-amber-500", bg: "bg-amber-50 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900" },
  cleaning: { label: "Cleaning", color: "text-blue-600 dark:text-blue-400", dotColor: "bg-blue-500", bg: "bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-900" },
}

function elapsed(date?: Date | string) {
  if (!date) return ""
  const m = Math.floor((Date.now() - new Date(date).getTime()) / 60000)
  return `${m}m`
}

export default function TablesPage() {
  const [tables, setTables] = useState<TableType[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTable, setSelectedTable] = useState<TableType | null>(null)
  const [tableOrders, setTableOrders] = useState<Order[]>([])
  const [filterStatus, setFilterStatus] = useState<string | null>(null)
  const selectedIdRef = useRef<string | null>(null)

  const load = useCallback(async () => {
    try {
      const data = await api.get<TableType[]>("/tables")
      setTables(data)
      if (selectedIdRef.current) {
        const updated = data.find(t => t.id === selectedIdRef.current)
        if (updated) {
          setSelectedTable(updated)
          if (updated.status !== "occupied") setTableOrders([])
        }
      }
    } catch (e) {
      console.error("Failed to load tables", e)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const i = setInterval(load, 8000)
    const t = setTimeout(load, 0)
    return () => { clearInterval(i); clearTimeout(t) }
  }, [load])

  const tableId = selectedTable?.id
  const tableStatus = selectedTable?.status

  useEffect(() => {
    if (!tableId || tableStatus !== "occupied") {
      const id = setTimeout(() => setTableOrders([]), 0)
      return () => clearTimeout(id)
    }
    let cancelled = false
    async function fetchOrders() {
      try {
        const data = await api.get<Order[]>(`/orders?tableId=${tableId}`)
        if (!cancelled) setTableOrders(data)
      } catch { /* ignore */ }
    }
    fetchOrders()
    return () => { cancelled = true }
  }, [tableId, tableStatus])

  async function setStatus(id: string, status: string) {
    try {
      await api.patch(`/tables/${id}`, { status })
      toast.success(`Table status updated to ${status}`)
      await load()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to update")
    }
  }

  const filteredTables = filterStatus
    ? tables.filter(t => t.status === filterStatus)
    : tables

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tables</h1>
          <p className="text-sm text-muted-foreground mt-1">Floor management & table status</p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={filterStatus === null ? "default" : "outline"}
          size="sm"
          onClick={() => setFilterStatus(null)}
          className="rounded-full"
        >
          All Tables
        </Button>
        {Object.entries(statusMeta).map(([k, v]) => (
          <Button
            key={k}
            variant={filterStatus === k ? "default" : "outline"}
            size="sm"
            onClick={() => setFilterStatus(k)}
            className="rounded-full gap-1.5"
          >
            <span className={`h-2 w-2 rounded-full ${v.dotColor}`} />
            {v.label}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Tables Grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {filteredTables.map((t) => {
              const meta = statusMeta[t.status] || statusMeta.available
              const isSelected = selectedTable?.id === t.id
              return (
                <Card
                  key={t.id}
                  onClick={() => {
                    selectedIdRef.current = t.id
                    setSelectedTable(t)
                  }}
                  className={`cursor-pointer transition-all duration-200 border-2 ${
                    isSelected
                      ? `${meta.bg} ring-2 ring-offset-2 ring-orange-500 shadow-lg`
                      : `${meta.bg} hover:shadow-md`
                  }`}
                >
                  <CardContent className="p-3 flex flex-col gap-2">
                    <div className="flex items-start justify-between">
                      <span className="text-2xl font-bold">{t.number}</span>
                      <span className={`h-2.5 w-2.5 rounded-full ${meta.dotColor}`} />
                    </div>
                    <p className="text-xs text-muted-foreground font-medium">
                      {meta.label}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {t.capacity} seats
                      {t.status === "occupied" && t.occupancyStartedAt && (
                        <span className="block">
                          {elapsed(t.occupancyStartedAt)} ago
                        </span>
                      )}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Detail Panel */}
        {selectedTable && (
          <div className="lg:col-span-1">
            <Card className="sticky top-4 border-2 bg-gradient-to-br from-orange-50 to-orange-50/50 dark:from-orange-950/20 dark:to-orange-950/10 border-orange-200 dark:border-orange-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="text-2xl font-bold">Table {selectedTable.number}</div>
                    <Badge className={`${statusMeta[selectedTable.status].color} bg-white/80 border`}>
                      {statusMeta[selectedTable.status].label}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Capacity</span>
                    <span className="font-medium">{selectedTable.capacity} seats</span>
                  </div>
                  {selectedTable.status === "occupied" && selectedTable.occupancyStartedAt && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{elapsed(selectedTable.occupancyStartedAt)}</span>
                    </div>
                  )}
                </div>

                {selectedTable.status === "occupied" && tableOrders.length > 0 && (
                  <div className="space-y-3 pt-2 border-t">
                    <div className="font-semibold text-sm">Recent Order</div>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {tableOrders[0].items.map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-xs">
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-muted-foreground">Qty: {item.quantity}</div>
                          </div>
                          <div className="text-right font-medium">
                            ₹{(item.unitPrice * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-2 mt-2 flex justify-between font-semibold text-sm">
                      <span>Total</span>
                      <span className="text-orange-600 dark:text-orange-400">₹{tableOrders[0].grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                )}

                {selectedTable.status === "occupied" && tableOrders.length === 0 && (
                  <p className="text-sm text-muted-foreground pt-2 border-t">No orders yet</p>
                )}

                <div className="grid grid-cols-2 gap-2 pt-2">
                  {Object.entries(statusMeta)
                    .filter(([s]) => s !== selectedTable.status)
                    .map(([s, v]) => (
                      <Button
                        key={s}
                        variant="outline"
                        size="sm"
                        className="text-xs"
                        onClick={() => setStatus(selectedTable.id, s)}
                      >
                        Mark {v.label}
                      </Button>
                    ))}
                </div>

                {selectedTable.status === "available" && (
                  <Button
                    className="w-full gap-2 bg-orange-500 hover:bg-orange-600"
                    onClick={() => setStatus(selectedTable.id, "occupied")}
                  >
                    <Plus className="h-4 w-4" />
                    Start Order
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
