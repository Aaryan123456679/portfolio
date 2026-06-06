"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { BadgeCheck, ExternalLink, ShieldCheck, Star } from "lucide-react"
import { useRef } from "react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { certifications } from "@/data/certifications"

const CERT_COLOR = "oklch(0.82 0.17 85)"

function CertCard({ cert, index }: { cert: (typeof certifications)[0]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-60, 60], [6, -6]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-60, 60], [-6, 6]), { stiffness: 300, damping: 30 })

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  return (
    <Reveal delay={index * 0.06}>
      <motion.a
        ref={ref}
        href={cert.credential ?? "#"}
        target={cert.credential ? "_blank" : undefined}
        rel="noopener noreferrer"
        style={{ rotateX, rotateY, transformPerspective: 600 }}
        onMouseMove={handleMove}
        onMouseLeave={() => { x.set(0); y.set(0) }}
        className="group relative block h-full overflow-hidden rounded-3xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/25 hover:shadow-[0_8px_40px_oklch(0.82_0.17_85/0.07)]"
      >
        {/* Shimmer */}
        <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at 50% 0%, ${CERT_COLOR}12 0%, transparent 60%)` }}
        />
        <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-50"
          style={{ background: CERT_COLOR }}
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10">
            <BadgeCheck className="h-5 w-5 text-primary" />
          </div>
          <div className="flex items-center gap-1.5">
            {"topper" in cert && cert.topper && (
              <span className="rounded-md bg-amber-400/10 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest text-amber-400 border border-amber-400/20">
                Topper
              </span>
            )}
            {cert.credential && (
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground/40 transition-colors group-hover:text-primary" />
            )}
          </div>
        </div>

        {/* Content */}
        <h3 className="mt-4 text-sm font-semibold leading-snug">{cert.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{cert.issuer}</p>

        {/* Score + date */}
        <div className="mt-4 flex items-center justify-between border-t border-border/30 pt-3">
          <span className="font-mono text-[10px] text-muted-foreground/50">{cert.date}</span>
          {"score" in cert && cert.score && (
            <span className="font-mono text-xs font-semibold text-primary">{cert.score}</span>
          )}
        </div>
      </motion.a>
    </Reveal>
  )
}

export function CertificationsSection() {
  const featured = certifications[0]
  const rest = certifications.slice(1)

  return (
    <section id="certifications" className="relative scroll-mt-24 py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-15" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background via-secondary/8 to-background" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Certifications"
          title="NPTEL Elite certifications"
          description="6 NPTEL Elite certifications from IITs — all scored 73% and above, with two Topper distinctions."
        />

        {/* Featured: Data Analytics with Python — Top 1% Topper */}
        <Reveal className="mb-6">
          <div className="group relative overflow-hidden rounded-3xl border border-primary/25 bg-card p-8 transition-all duration-300 hover:shadow-[0_8px_50px_oklch(0.82_0.17_85/0.10)]">
            <div className="h-px w-full bg-linear-to-r from-primary via-primary/40 to-transparent mb-8" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/8 blur-3xl" />

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/12 text-primary">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-xs uppercase tracking-widest text-primary">Featured · NPTEL Elite</p>
                    <span className="rounded-md bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400 border border-amber-400/20">
                      Top 1% Topper
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-semibold">{featured.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {featured.issuer} · {featured.date}
                    {"score" in featured && featured.score && (
                      <span className="ml-2 font-semibold text-primary">{featured.score}</span>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-xl border border-border/40 bg-secondary/30 px-3 py-2">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  <span className="ml-1 font-mono text-xs text-primary">Elite</span>
                </div>
                {featured.credential && (
                  <a
                    href={featured.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-all hover:bg-primary/15"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View Credential
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {rest.map((cert, i) => (
            <CertCard key={cert.name} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
