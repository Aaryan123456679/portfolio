"use client"

import dynamic from "next/dynamic"
import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import { ArrowDown, Sparkles } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { useRef } from "react"
import { profile } from "@/data/profile"

const HeroScene = dynamic(() => import("@/components/hero-scene").then((m) => m.HeroScene), {
  ssr: false,
})

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 0.94])

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 3D background with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <HeroScene />
      </motion.div>

      {/* Grid overlay */}
      <div className="pointer-events-none absolute inset-0 z-1 grid-bg opacity-30" />

      {/* Radial gradient vignette */}
      <div className="pointer-events-none absolute inset-0 z-2 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,transparent_30%,oklch(0.12_0.010_264)_90%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-2 h-48 bg-linear-to-t from-background to-transparent" />

      <motion.div
        className="relative z-10 mx-auto max-w-5xl px-6 text-center"
        style={{ opacity, scale }}
        variants={container}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={item} className="mb-8 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/8 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-primary backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            {profile.subtitle}
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={item}
          className="text-balance text-6xl font-semibold tracking-tight sm:text-7xl md:text-8xl"
        >
          <span className="text-gradient-gold">{profile.name}</span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={item}
          className="mt-5 text-xl font-medium text-foreground/80 sm:text-2xl md:text-3xl"
        >
          {profile.title}
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        {/* Interest pills row */}
        <motion.div variants={item} className="mt-10 overflow-hidden">
          <div className="flex flex-wrap justify-center gap-2">
            {profile.interests.map((interest, i) => (
              <motion.span
                key={interest}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.06 }}
                className="rounded-full border border-border/60 bg-card/40 px-3.5 py-1.5 text-sm text-muted-foreground backdrop-blur-sm"
              >
                {interest}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-[0_0_30px_oklch(0.82_0.17_85/0.4)]"
          >
            <span className="relative z-10">View Projects</span>
            <svg className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            <span className="absolute inset-0 bg-linear-to-r from-primary via-amber-400 to-primary bg-size-[200%] transition-all duration-500 group-hover:bg-position-[100%]" />
          </button>

          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/30 px-7 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-card/50 hover:text-primary"
          >
            Get in Touch
          </button>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-card/30 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:border-primary/40 hover:text-primary"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-card/30 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:border-primary/40 hover:text-primary"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={item}
          className="mt-14 grid grid-cols-3 gap-4 border-t border-border/30 pt-10 sm:gap-8"
        >
          {[
            { value: "5+", label: "Projects Built" },
            { value: "3+", label: "Internships" },
            { value: "700+", label: "DSA Problems" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-semibold text-gradient-gold sm:text-3xl">{stat.value}</div>
              <div className="mt-1 font-mono text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/60 transition-colors hover:text-muted-foreground"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.button>
    </section>
  )
}
