import type { Metadata, Viewport } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LocaleProvider } from "@/lib/locale-context"
import { LayoutShell } from "@/components/layout-shell"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

export const metadata: Metadata = {
  title: "Security Awareness Platform",
  description:
    "Learn how to protect yourself from cyber threats. Essential knowledge and practical tips for cybersecurity awareness.",
  generator: "v0.app",
  keywords: [
    "cybersecurity",
    "security awareness",
    "phishing",
    "malware",
    "online safety",
  ],
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#1a3a5c",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body className="font-sans antialiased">
        <LocaleProvider>
          <LayoutShell>{children}</LayoutShell>
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  )
}
