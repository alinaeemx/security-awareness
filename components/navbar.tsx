"use client"

import { useState } from "react"
import { useLocale } from "@/lib/locale-context"
import { Shield, Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

const NAV_SECTIONS = ["home", "tips", "threats", "resources", "quiz", "about"] as const

export function Navbar() {
  const { t, locale, toggleLocale } = useLocale()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2 text-primary"
          aria-label="Go to home"
        >
          <Shield className="h-7 w-7" />
          <span className="text-lg font-bold tracking-tight text-foreground">
            SecureAware
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_SECTIONS.map((key) => (
            <li key={key}>
              <button
                onClick={() => handleNavClick(key)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {t.nav[key]}
              </button>
            </li>
          ))}
        </ul>

        {/* Language Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleLocale}
            className="gap-1.5 text-xs font-semibold"
            aria-label="Toggle language"
          >
            <Globe className="h-3.5 w-3.5" />
            {locale === "en" ? "AR" : "EN"}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card md:hidden">
          <ul className="flex flex-col px-4 py-3">
            {NAV_SECTIONS.map((key) => (
              <li key={key}>
                <button
                  onClick={() => handleNavClick(key)}
                  className="w-full rounded-lg px-3 py-2.5 text-start text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {t.nav[key]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
