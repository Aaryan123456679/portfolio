"use client"

import { useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { Reveal, SectionHeading } from "@/components/reveal"
import { profile, socials } from "@/data/profile"

const iconMap = {
  Email: Mail,
  LinkedIn: LinkedinIcon,
  GitHub: GithubIcon,
  Phone: Phone,
} as const

const contactColors: Record<string, string> = {
  Email: "oklch(0.82 0.17 85)",
  LinkedIn: "oklch(0.7 0.18 260)",
  GitHub: "oklch(0.8 0.005 264)",
  Phone: "oklch(0.75 0.15 160)",
}

function MagneticCard({
  label,
  handle,
  href,
  copyValue,
}: {
  label: string
  handle: string
  href: string
  copyValue: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const moveX = useSpring(x, { stiffness: 180, damping: 18 })
  const moveY = useSpring(y, { stiffness: 180, damping: 18 })
  const [copied, setCopied] = useState(false)
  const Icon = iconMap[label as keyof typeof iconMap] ?? Mail
  const color = contactColors[label] ?? "oklch(0.82 0.17 85)"

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.12)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.12)
  }

  const copy = async (e: React.MouseEvent) => {
    e.preventDefault()
    await navigator.clipboard.writeText(copyValue)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: moveX, y: moveY }}
      onMouseMove={handleMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      className="group relative"
    >
      <div
        className="relative overflow-hidden rounded-3xl border bg-card p-6 transition-all duration-300"
        style={{ borderColor: `${color}25` }}
      >
        {/* Glow */}
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
          style={{ background: color }}
        />

        <div className="flex items-center justify-between">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl border"
            style={{ borderColor: `${color}30`, background: `${color}10` }}
          >
            <Icon className="h-5 w-5" style={{ color }} />
          </div>
          <button
            onClick={copy}
            aria-label={`Copy ${label}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/60 text-muted-foreground/60 transition-all hover:border-primary/40 hover:text-primary"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-primary" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50">
          {label}
        </p>
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="mt-1 flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-primary"
        >
          <span className="truncate">{handle}</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
        </a>
      </div>
    </motion.div>
  )
}

export function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-15" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background via-secondary/8 to-background" />

      <div className="relative mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something worth remembering"
          description="Open to roles, collaborations, and interesting systems problems. I usually respond within a day."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {socials.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <MagneticCard
                label={s.label}
                handle={s.handle}
                href={s.href}
                copyValue={s.handle}
              />
            </Reveal>
          ))}
        </div>

        {/* CTA block */}
        <Reveal delay={0.25} className="mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card p-10 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,oklch(0.82_0.17_85/0.06)_0%,transparent_60%)]" />
            <div className="h-px w-full bg-linear-to-r from-transparent via-primary/40 to-transparent mb-10" />

            <div className="relative">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                <Send className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold">Prefer email?</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Drop me a line directly — I&apos;ll get back to you within a day.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_30px_oklch(0.82_0.17_85/0.4)]"
              >
                {profile.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <span className="font-mono">© {new Date().getFullYear()} {profile.name}</span>
        <div className="flex items-center gap-6">
          <span className="text-xs text-muted-foreground/50">
            Built with Three.js · Framer Motion · Next.js
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-muted-foreground/50">Open to opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
