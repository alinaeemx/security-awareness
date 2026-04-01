"use client"

import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TipsSection } from "@/components/tips-section"
import { ThreatsSection } from "@/components/threats-section"
import { ResourcesSection } from "@/components/resources-section"
import { QuizSection } from "@/components/quiz-section"
import { AboutSection } from "@/components/about-section"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TipsSection />
        <ThreatsSection />
        <ResourcesSection />
        <QuizSection />
        <AboutSection />
      </main>
      <SiteFooter />
    </div>
  )
}
