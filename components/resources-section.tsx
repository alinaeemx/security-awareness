"use client"

import { useLocale } from "@/lib/locale-context"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

export function ResourcesSection() {
  const { t } = useLocale()

  return (
    <section id="resources" className="bg-background px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t.resources.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            {t.resources.subtitle}
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.resources.items.map((item, i) => (
            <a
              key={i}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="h-full border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="flex h-full flex-col justify-between gap-4 p-6">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-semibold text-card-foreground group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    <span>{"Visit Resource"}</span>
                    <ExternalLink className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
