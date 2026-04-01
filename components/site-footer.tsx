"use client"

import { useLocale } from "@/lib/locale-context"
import { Shield } from "lucide-react"

export function SiteFooter() {
  const { t } = useLocale()

  return (
    <footer className="border-t border-border bg-hero-gradient-from px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-4">
          {/* Brand */}
          <div className="flex items-center gap-2 text-primary-foreground">
            <Shield className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">SecureAware</span>
          </div>
          <p className="max-w-sm text-center text-sm leading-relaxed text-primary-foreground/60">
            {t.footer.builtWith}
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-primary-foreground/10 pt-6">
          <p className="text-center text-xs text-primary-foreground/50">
            {"© "}{new Date().getFullYear()}{" "}
            {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
