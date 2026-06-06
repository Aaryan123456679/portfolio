"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Briefcase, MapPin, ChevronDown, ExternalLink } from "lucide-react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { experiences } from "@/data/experience"
import { cn } from "@/lib/utils"

export function ExperienceSection() {
  const [open, setOpen] = useState<number>(0)

  return (
    <section id="experience" className="relative scroll-mt-24 py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-15" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background via-secondary/8 to-background" />

      <div className="relative mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="A career in motion"
          description="Each stop on the journey — select a station to expand what happened there."
        />

        {/* Transit route */}
        <div className="relative">
          {/* Vertical rail line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-linear-to-b from-primary/40 via-primary/20 to-transparent md:left-8" />

          <div className="space-y-3">
            {experiences.map((exp, i) => {
              const isOpen = open === i
              return (
                <Reveal key={exp.company} delay={i * 0.08}>
                  <div className="relative pl-16 md:pl-20">
                    {/* Station dot */}
                    <motion.div
                      className={cn(
                        "absolute left-4 top-7 z-10 h-5 w-5 -translate-x-1/2 rounded-full border-2 transition-all duration-300 md:left-8",
                        isOpen
                          ? "border-primary bg-primary shadow-[0_0_16px_oklch(0.82_0.17_85/0.5)]"
                          : "border-border bg-background",
                      )}
                      animate={isOpen ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                      transition={{ duration: 0.4 }}
                    />

                    {/* Station number */}
                    <div
                      className={cn(
                        "absolute left-0 top-6 flex h-5 items-center font-mono text-[10px] font-bold transition-colors",
                        isOpen ? "text-primary" : "text-muted-foreground/40",
                      )}
                    >
                      <span className="mr-1 md:hidden">0{i + 1}</span>
                    </div>

                    {/* Card */}
                    <motion.div
                      className={cn(
                        "overflow-hidden rounded-3xl border bg-card transition-all duration-300",
                        isOpen
                          ? "border-primary/30 shadow-[0_4px_30px_oklch(0.82_0.17_85/0.07)]"
                          : "border-border/60 hover:border-border",
                      )}
                    >
                      {/* Header — always visible */}
                      <button
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
                        aria-expanded={isOpen}
                      >
                        <div className="flex items-start gap-4">
                          <div className={cn(
                            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300",
                            isOpen
                              ? "border-primary/30 bg-primary/10 text-primary"
                              : "border-border/60 bg-secondary/30 text-muted-foreground",
                          )}>
                            <Briefcase className="h-4 w-4" />
                          </div>
                          <div>
                            <p className={cn("text-base font-semibold leading-tight transition-colors", isOpen && "text-primary")}>
                              {exp.role}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-muted-foreground">{exp.company}</p>
                            <div className="mt-1.5 flex items-center gap-3 font-mono text-xs text-muted-foreground/60">
                              <span>{exp.duration}</span>
                              <span>·</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {exp.location}
                              </span>
                            </div>
                            {"headline" in exp && (
                              <p className="mt-2 text-xs leading-relaxed text-muted-foreground/70 italic">
                                {(exp as { headline: string }).headline}
                              </p>
                            )}
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="shrink-0 pt-1"
                        >
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        </motion.div>
                      </button>

                      {/* Expanded content */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-border/40 px-6 pb-7 pt-6 sm:px-7">
                              <div className="grid gap-6 sm:grid-cols-2">
                                <div>
                                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60">
                                    Contributions
                                  </p>
                                  <ul className="mt-3 space-y-2.5">
                                    {exp.contributions.map((c) => (
                                      <li key={c} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                                        <span className="leading-relaxed">{c}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="space-y-5">
                                  <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60">
                                      Impact
                                    </p>
                                    <p className="mt-2 rounded-xl border border-primary/20 bg-primary/8 px-4 py-3 text-sm font-medium text-primary">
                                      {exp.impact}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/60">
                                      Stack
                                    </p>
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                      {exp.technologies.map((t) => (
                                        <span key={t} className="rounded-lg bg-secondary/50 px-2.5 py-1 text-xs text-secondary-foreground">
                                          {t}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* Terminal stop */}
          <div className="relative ml-16 mt-3 pl-0 md:ml-20">
            <div className="absolute -left-10 top-3.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-border bg-background md:-left-12" />
            <p className="font-mono text-xs text-muted-foreground/40">More to come · actively building</p>
          </div>
        </div>
      </div>
    </section>
  )
}
