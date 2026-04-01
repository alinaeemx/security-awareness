"use client"

import { useLocale } from "@/lib/locale-context"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Building2, BookOpen, Users, Calendar, UserCheck, Target, Monitor, Code } from "lucide-react"

export function AboutSection() {
  const { t } = useLocale()

  const infoRows = [
    {
      icon: BookOpen,
      label: t.about.projectLabel,
      value: t.about.projectValue,
    },
    {
      icon: Target,
      label: t.about.projectGoalLabel,
      value: t.about.projectGoalValue,
    },
    {
      icon: Monitor,
      label: t.about.systemTypeLabel,
      value: t.about.systemTypeValue,
    },
    {
      icon: Code,
      label: t.about.technologiesLabel,
      value: t.about.technologies.join(" • "),
    },
    {
      icon: Building2,
      label: t.about.universityLabel,
      value: t.about.universityValue,
    },
    {
      icon: GraduationCap,
      label: t.about.collegeLabel,
      value: t.about.collegeValue,
    },
    {
      icon: Users,
      label: t.about.studentsLabel,
      value: t.about.students.join("  |  "),
    },
    {
      icon: UserCheck,
      label: t.about.supervisorLabel,
      value: t.about.supervisorValue,
    },
    {
      icon: Calendar,
      label: t.about.yearLabel,
      value: t.about.yearValue,
    },
  ]

  return (
    <section id="about" className="bg-secondary px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 text-center">
          <h2 className="text-pretty text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {t.about.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            {t.about.subtitle}
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          {/* Description */}
          <p className="mb-10 text-center text-base leading-relaxed text-muted-foreground">
            {t.about.description}
          </p>

          {/* Student Info Card */}
          <Card className="border border-border bg-card shadow-sm">
            <CardContent className="p-0">
              {infoRows.map((row, i) => {
                const Icon = row.icon
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-4 px-6 py-4 ${
                      i < infoRows.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-3">
                      <span className="text-sm font-medium text-muted-foreground">
                        {row.label}
                      </span>
                      <span className="text-sm font-semibold text-card-foreground">
                        {row.value}
                      </span>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
