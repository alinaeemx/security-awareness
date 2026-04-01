"use client"

import { useLocale } from "@/lib/locale-context"
import { Button } from "@/components/ui/button"
import { Shield, Lock, Eye, Fingerprint } from "lucide-react"

export function HeroSection() {
  const { t } = useLocale()

  const handleCta = () => {
    const el = document.getElementById("tips")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-gradient-from px-4 py-20 md:py-32 lg:px-8"
    >
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute top-10 start-10 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute bottom-10 end-20 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 md:flex-row md:items-center md:justify-between">
        {/* Text Content */}
        <div className="flex max-w-2xl flex-col items-center text-center md:items-start md:text-start">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold text-primary">
              {"Security Awareness"}
            </span>
          </div>

          <h1 className="text-pretty text-4xl font-bold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
            {t.hero.headline}
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/70 md:text-lg">
            {t.hero.description}
          </p>

          <Button
            size="lg"
            onClick={handleCta}
            className="mt-8 bg-primary px-8 text-primary-foreground shadow-lg transition-transform hover:scale-105 hover:bg-primary/90"
          >
            {t.hero.cta}
          </Button>
        </div>

        {/* Decorative Icon Grid */}
        <div className="hidden shrink-0 md:block">
          <div className="grid grid-cols-2 gap-4">
            {[Shield, Lock, Eye, Fingerprint].map((Icon, i) => (
              <div
                key={i}
                className="flex h-28 w-28 items-center justify-center rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 backdrop-blur-sm transition-transform hover:scale-105 lg:h-32 lg:w-32"
              >
                <Icon className="h-10 w-10 text-primary-foreground/60 lg:h-12 lg:w-12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
