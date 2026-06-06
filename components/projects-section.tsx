"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, X, Layers, ChevronRight } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { Reveal, SectionHeading } from "@/components/reveal"
import { projects, type Project } from "@/data/projects"

const CATEGORY_COLORS: Record<string, { text: string; bg: string; border: string }> = {
  "AI Infrastructure": { text: "oklch(0.82 0.17 85)", bg: "oklch(0.82 0.17 85 / 0.08)", border: "oklch(0.82 0.17 85 / 0.2)" },
  "Backend Systems":   { text: "oklch(0.7 0.18 260)", bg: "oklch(0.7 0.18 260 / 0.08)", border: "oklch(0.7 0.18 260 / 0.2)" },
  "Quantitative Finance": { text: "oklch(0.75 0.15 160)", bg: "oklch(0.75 0.15 160 / 0.08)", border: "oklch(0.75 0.15 160 / 0.2)" },
  "Real-Time Systems":  { text: "oklch(0.72 0.18 30)", bg: "oklch(0.72 0.18 30 / 0.08)", border: "oklch(0.72 0.18 30 / 0.2)" },
}

function getCategoryColor(cat: string) {
  return CATEGORY_COLORS[cat] ?? { text: "oklch(0.82 0.17 85)", bg: "oklch(0.82 0.17 85 / 0.08)", border: "oklch(0.82 0.17 85 / 0.2)" }
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const color = getCategoryColor(project.category)

  return (
    <Reveal delay={index * 0.07}>
      <motion.button
        onClick={onOpen}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="group relative block h-full w-full overflow-hidden rounded-3xl border border-border/60 bg-card text-left transition-all duration-300 hover:border-primary/30 hover:shadow-[0_8px_40px_oklch(0.82_0.17_85/0.08)]"
      >
        {/* Color accent bar */}
        <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${color.text}, transparent)` }} />

        <div className="p-7">
          {/* Top row */}
          <div className="flex items-start justify-between gap-3">
            <span
              className="rounded-lg px-2.5 py-1 font-mono text-xs font-medium"
              style={{ color: color.text, background: color.bg, border: `1px solid ${color.border}` }}
            >
              {project.category}
            </span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground/60">{project.year}</span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground/40 transition-all duration-200 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>

          {/* Name + blurb */}
          <h3 className="mt-5 text-xl font-semibold leading-tight">{project.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.blurb}</p>

          {/* Impact */}
          <p className="mt-4 text-sm font-medium" style={{ color: color.text }}>{project.impact}</p>

          {/* Tech stack */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span key={tech} className="rounded-md bg-secondary/50 px-2 py-1 text-xs text-secondary-foreground">
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="rounded-md px-2 py-1 text-xs text-muted-foreground/60">
                +{project.technologies.length - 5} more
              </span>
            )}
          </div>
        </div>

        {/* Bottom links */}
        <div className="flex items-center justify-between border-t border-border/40 px-7 py-4">
          <span className="text-xs text-muted-foreground/50 transition-colors group-hover:text-muted-foreground">
            Click to explore architecture
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>
      </motion.button>
    </Reveal>
  )
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  if (!project) return null
  const color = getCategoryColor(project.category)

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-background/85 backdrop-blur-md" />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border/60 bg-card shadow-2xl"
          >
            {/* Header accent */}
            <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${color.text}, transparent 60%)` }} />

            {/* Close */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/60 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-8 sm:p-10">
              {/* Category + year */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-lg px-2.5 py-1 font-mono text-xs font-medium"
                  style={{ color: color.text, background: color.bg, border: `1px solid ${color.border}` }}
                >
                  {project.category}
                </span>
                <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
              </div>

              <h2 className="mt-4 text-3xl font-semibold">{project.name}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>

              {/* Impact highlight */}
              <div
                className="mt-6 rounded-2xl p-4"
                style={{ background: color.bg, border: `1px solid ${color.border}` }}
              >
                <p className="text-sm font-medium" style={{ color: color.text }}>Impact</p>
                <p className="mt-1 text-sm text-muted-foreground">{project.impact}</p>
              </div>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {/* Features */}
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground/70">
                    <Layers className="h-4 w-4" />
                    Features
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color.text }} />
                        <span className="leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Decisions */}
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground/70">
                    <ChevronRight className="h-4 w-4" />
                    Engineering Decisions
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {project.decisions.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/40" />
                        <span className="leading-relaxed">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Challenges */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground/70">
                  Key Challenges
                </h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.challenges.map((c, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-border/40 bg-secondary/20 p-3.5 text-xs leading-relaxed text-muted-foreground"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech stack */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground/70">
                  Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-lg bg-secondary/50 px-3 py-1.5 text-xs text-secondary-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="mt-8 flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-secondary/30 px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <GithubIcon className="h-4 w-4" />
                    View Source
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-all"
                    style={{
                      borderColor: color.border,
                      color: color.text,
                      background: color.bg,
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ProjectsSection() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section id="projects" className="relative scroll-mt-24 py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg-sm opacity-25" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Selected engineering work"
          description="Systems I designed and built end-to-end. Click any card to explore the architecture, decisions, and impact."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setActive(project)}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}
