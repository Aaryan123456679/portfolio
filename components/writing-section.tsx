"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { MediumIcon } from "@/components/icons"
import { Reveal, SectionHeading } from "@/components/reveal"
import { writingProfile } from "@/data/writing"

export function WritingSection() {
  return (
    <section id="writing" className="relative scroll-mt-24 py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg-sm opacity-10" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Writing"
          title="Notes from the field"
          description="Long-form thoughts on AI systems, backend architecture, and the gap between what works in a demo and what survives production."
        />

        <Reveal>
          <motion.a
            href={writingProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            className="group relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl border border-border/60 bg-card p-10 text-center transition-all duration-300 hover:border-primary/25 hover:shadow-[0_8px_40px_oklch(0.82_0.17_85/0.08)] sm:flex-row sm:items-center sm:justify-between sm:text-left"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/8 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                <MediumIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-primary">{writingProfile.platform}</p>
                <h3 className="mt-1 text-lg font-semibold">{writingProfile.handle}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{writingProfile.description}</p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-all group-hover:bg-primary/15">
              Read on Medium
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </motion.a>
        </Reveal>
      </div>
    </section>
  )
}
