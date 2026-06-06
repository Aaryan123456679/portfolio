"use client"

import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import { Reveal, SectionHeading } from "@/components/reveal"
import { profile } from "@/data/profile"
import { skillGroups } from "@/data/skills"

const TechOrbitScene = dynamic(
  () => import("@/components/tech-orbit-scene").then((m) => m.TechOrbitScene),
  { ssr: false },
)

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 py-32">
      {/* subtle grid background */}
      <div className="pointer-events-none absolute inset-0 grid-bg-sm opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About"
          title="Building systems that think"
          description={profile.intro}
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Tech orbit */}
          <Reveal className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card" style={{ height: 420 }}>
              <TechOrbitScene />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,oklch(0.16_0.012_264)_95%)]" />
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-linear-to-t from-card to-transparent" />
              <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-widest text-muted-foreground/60">
                tech stack · in orbit
              </span>
            </div>
          </Reveal>

          {/* Philosophy + interests */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <Reveal>
              <div className="flex-1 rounded-3xl border border-border/60 bg-card p-7">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">Philosophy</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{profile.philosophy}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-border/60 bg-card p-7">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">Interests</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-border/50 bg-secondary/40 px-3 py-1.5 text-sm text-secondary-foreground"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* What I build */}
        <Reveal delay={0.1} className="mt-8">
          <div className="rounded-3xl border border-border/60 bg-card p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
              <div className="shrink-0 lg:w-64">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">What I build</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Projects that combine AI reasoning with reliable infrastructure.
                </p>
              </div>
              <div className="grid flex-1 gap-4 sm:grid-cols-2">
                {profile.building.map((item, i) => (
                  <motion.div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-border/40 bg-secondary/20 p-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary text-xs font-bold">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Skill groups */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.06}>
              <div className="group h-full rounded-3xl border border-border/60 bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_30px_oklch(0.82_0.17_85/0.06)]">
                <p className="font-mono text-xs uppercase tracking-widest text-primary">{group.category}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-secondary/50 px-2.5 py-1 text-xs text-secondary-foreground transition-colors group-hover:bg-secondary/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
