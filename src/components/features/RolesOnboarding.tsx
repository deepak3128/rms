"use client"

import { Users, ChefHat, Utensils, Wine } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const roles = [
  {
    id: "management",
    title: "Management Team",
    icon: Users,
    description:
      "Overview of all restaurant operations, staff management, and business analytics in one centralized dashboard.",
    color: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-50 dark:bg-blue-950/20",
    borderColor: "border-blue-200 dark:border-blue-800",
  },
  {
    id: "kitchen",
    title: "Kitchen Staff",
    icon: ChefHat,
    description:
      "Live order tickets with preparation timers, item-level status updates, and sound alerts for new incoming orders.",
    color: "from-orange-500 to-orange-600",
    lightBg: "bg-orange-50 dark:bg-orange-950/20",
    borderColor: "border-orange-200 dark:border-orange-800",
  },
  {
    id: "front-of-house",
    title: "Front-of-House Staff",
    icon: Utensils,
    description:
      "Table management, customer seating, order taking with menu browsing, and customer satisfaction tracking.",
    color: "from-purple-500 to-purple-600",
    lightBg: "bg-purple-50 dark:bg-purple-950/20",
    borderColor: "border-purple-200 dark:border-purple-800",
  },
  {
    id: "bar",
    title: "Bar Staff",
    icon: Wine,
    description:
      "Beverage orders, inventory management for bar items, and mixed drink preparation tracking.",
    color: "from-amber-500 to-amber-600",
    lightBg: "bg-amber-50 dark:bg-amber-950/20",
    borderColor: "border-amber-200 dark:border-amber-800",
  },
]

export default function RolesOnboarding() {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Key Positions in Restaurant
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our mobile app guides you through 4 essential roles with linear concepts and user interface mockups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <div
                key={role.id}
                className={`group relative overflow-hidden rounded-2xl border-2 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${role.lightBg} ${role.borderColor}`}
              >
                {/* Gradient background overlay */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${role.color} transition-opacity duration-300`}
                />

                <Card className="relative border-0 bg-transparent shadow-none">
                  <CardHeader className="pb-3">
                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${role.color} text-white w-fit mb-3`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl md:text-lg">{role.title}</CardTitle>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {role.description}
                    </p>

                    {/* Indicator dots */}
                    <div className="flex gap-1.5 mt-4 pt-4 border-t">
                      {[...Array(4)].map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 rounded-full transition-all ${
                            i === 0
                              ? `flex-1 bg-gradient-to-r ${role.color}`
                              : "w-1.5 bg-muted"
                          }`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <button className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
