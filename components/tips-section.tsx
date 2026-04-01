"use client"

import { useLocale } from "@/lib/locale-context"
import { Card, CardContent } from "@/components/ui/card"
import {
  KeyRound,
  ShieldCheck,
  RefreshCw,
  Mail,
  Wifi,
  HardDrive,
} from "lucide-react"

const ICONS = [KeyRound, ShieldCheck, RefreshCw, Mail, Wifi, HardDrive]

export function TipsSection() {
  const { t } = useLocale()

  return (
    <section id="tips" className="bg-background px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t.tips.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            {t.tips.subtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.tips.items.map((item, i) => {
            const Icon = ICONS[i]
            return (
              <Card
                key={i}
                className="group border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
              >
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
