"use client"

import { useLocale } from "@/lib/locale-context"
import { Card, CardContent } from "@/components/ui/card"
import { FishingHook, Bug, KeyRound, Users } from "lucide-react"

const ICONS = [FishingHook, Bug, KeyRound, Users]

const THREAT_COLORS = [
  "bg-destructive/10 text-destructive group-hover:bg-destructive group-hover:text-primary-foreground",
  "bg-chart-2/10 text-chart-2 group-hover:bg-chart-2 group-hover:text-primary-foreground",
  "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground",
  "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground",
]

export function ThreatsSection() {
  const { t } = useLocale()

  return (
    <section id="threats" className="bg-secondary px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t.threats.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            {t.threats.subtitle}
          </p>
        </div>

        {/* Threat Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {t.threats.items.map((item, i) => {
            const Icon = ICONS[i]
            return (
              <Card
                key={i}
                className="group border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
              >
                <CardContent className="flex items-start gap-5 p-6">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition-colors ${THREAT_COLORS[i]}`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-card-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
