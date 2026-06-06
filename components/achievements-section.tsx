"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Award, Star, Trophy, Zap } from "lucide-react"
import { useRef } from "react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { achievements } from "@/data/achievements"

const ICONS = [Trophy, Award, Star, Zap]

function HolographicCard({
  achievement,
  icon: Icon,
  index,
}: {
  achievement: (typeof achievements)[0]
  icon: typeof Trophy
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-80, 80], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-80, 80], [-8, 8]), { stiffness: 300, damping: 30 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const colors = [
    { glow: "oklch(0.82 0.17 85)", border: "oklch(0.82 0.17 85 / 0.35)", bg: "oklch(0.82 0.17 85 / 0.06)" },
    { glow: "oklch(0.7 0.18 260)", border: "oklch(0.7 0.18 260 / 0.35)", bg: "oklch(0.7 0.18 260 / 0.06)" },
    { glow: "oklch(0.75 0.15 160)", border: "oklch(0.75 0.15 160 / 0.35)", bg: "oklch(0.75 0.15 160 / 0.06)" },
    { glow: "oklch(0.72 0.18 30)", border: "oklch(0.72 0.18 30 / 0.35)", bg: "oklch(0.72 0.18 30 / 0.06)" },
  ]
  const color = colors[index % colors.length]

  return (
    <Reveal delay={index * 0.08}>
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="group h-full cursor-default"
      >
        <div
          className="relative h-full overflow-hidden rounded-3xl border bg-card p-7 transition-all duration-300"
          style={{ borderColor: color.border }}
        >
          {/* Holographic shimmer */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: `radial-gradient(circle at 50% 50%, ${color.bg} 0%, transparent 70%)` }}
          />

          {/* Glow orb */}
          <div
            className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
            style={{ background: color.glow }}
          />

          <div className="flex items-start justify-between gap-4">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-2xl border"
              style={{ borderColor: color.border, background: color.bg }}
            >
              <Icon className="h-5 w-5" style={{ color: color.glow }} />
            </div>
            <span className="font-mono text-xs text-muted-foreground">{achievement.date}</span>
          </div>

          <h3 className="mt-5 text-xl font-semibold leading-snug">{achievement.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{achievement.description}</p>

          <div
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium"
            style={{ background: color.bg, color: color.glow, border: `1px solid ${color.border}` }}
          >
            <span className="h-1 w-1 rounded-full" style={{ background: color.glow }} />
            {achievement.impact}
          </div>
        </div>
      </motion.div>
    </Reveal>
  )
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background via-secondary/10 to-background" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones & recognition"
          description="Moments that shaped how I think about engineering and what I aim for."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((a, i) => (
            <HolographicCard
              key={a.title}
              achievement={a}
              icon={ICONS[i % ICONS.length]}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
