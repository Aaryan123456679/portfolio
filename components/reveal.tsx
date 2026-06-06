"use client"

import { motion, type Variants } from "framer-motion"
import type { ReactNode } from "react"

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

const slideVariants: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

export function Reveal({
  children,
  delay = 0,
  className,
  variant = "default",
}: {
  children: ReactNode
  delay?: number
  className?: string
  variant?: "default" | "slide" | "scale"
}) {
  const variants =
    variant === "slide" ? slideVariants : variant === "scale" ? scaleVariants : defaultVariants

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string
  title: string
  description?: string
  align?: "center" | "left"
}) {
  return (
    <div className={`mb-16 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-primary">
          <span className="h-1 w-1 rounded-full bg-primary" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
