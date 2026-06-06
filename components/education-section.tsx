"use client"

import { motion } from "framer-motion"
import { GraduationCap, MapPin, Calendar } from "lucide-react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { education } from "@/data/education"

export function EducationSection() {
  return (
    <section id="education" className="relative scroll-mt-24 py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg-sm opacity-20" />

      <div className="relative mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="Where the curiosity for systems thinking began."
        />

        <div className="space-y-5">
          {education.map((edu, i) => (
            <Reveal key={edu.institution} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-[0_8px_40px_oklch(0.82_0.17_85/0.06)]">
                {/* Accent line */}
                <div className="h-px w-full bg-linear-to-r from-primary/50 via-primary/20 to-transparent" />

                {/* Glow */}
                <div className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full bg-primary/5 blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />

                <div className="p-8 sm:p-10">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold leading-tight">{edu.institution}</h3>
                        <p className="mt-1.5 text-primary font-medium">
                          {edu.degree} · {edu.field}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground/70">
                          <span className="flex items-center gap-1.5">
                            <MapPin className="h-3 w-3" />
                            {edu.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 font-mono text-sm text-primary">
                        <Calendar className="h-3.5 w-3.5" />
                        {edu.duration}
                      </span>
                      {"cgpa" in edu && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-secondary/40 px-3 py-1 font-mono text-xs text-muted-foreground">
                          CGPA {(edu as { cgpa: string }).cgpa}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mt-8 border-t border-border/40 pt-6">
                    <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground/60">
                      Highlights
                    </p>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {edu.highlights.map((h, j) => (
                        <motion.div
                          key={h}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.08, duration: 0.5 }}
                          className="rounded-2xl border border-border/40 bg-secondary/20 p-4 text-sm leading-relaxed text-muted-foreground"
                        >
                          {h}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
