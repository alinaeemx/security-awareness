"use client"

import { useLocale } from "@/lib/locale-context"
import { useEffect, type ReactNode } from "react"

export function LayoutShell({ children }: { children: ReactNode }) {
  const { dir, locale } = useLocale()

  useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = locale
  }, [dir, locale])

  return <>{children}</>
}
