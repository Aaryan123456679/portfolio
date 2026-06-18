"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "achievements", label: "Achievements" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certs" },
  { id: "writing", label: "Writing" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
]

export function Navigation() {
  const [active, setActive] = useState("home")
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 150, damping: 30, mass: 0.2 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -45% 0px" },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left"
        style={{
          scaleX: progress,
          background: "linear-gradient(90deg, oklch(0.82 0.17 85), oklch(0.75 0.18 75))",
        }}
      />

      {/* Desktop floating dock */}
      <motion.nav
        className="fixed left-1/2 top-5 z-40 hidden -translate-x-1/2 md:block"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <div
          className={cn(
            "flex items-center gap-0.5 rounded-full px-2 py-2 transition-all duration-300",
            scrolled
              ? "border border-border/80 bg-background/80 shadow-2xl shadow-black/20 backdrop-blur-2xl"
              : "border border-border/40 bg-card/40 backdrop-blur-xl",
          )}
        >
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => handleClick(s.id)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200",
                active === s.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active === s.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-10">{s.label}</span>
            </button>
          ))}
        </div>
      </motion.nav>

      {/* Mobile toggle */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-background/80 text-foreground backdrop-blur-xl md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.2 }}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.div>
      </motion.button>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={open ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-1 bg-background/96 backdrop-blur-2xl md:hidden"
      >
        {sections.map((s, i) => (
          <motion.button
            key={s.id}
            onClick={() => handleClick(s.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: open ? i * 0.04 : 0, duration: 0.35 }}
            className={cn(
              "rounded-xl px-8 py-3.5 text-lg font-medium transition-colors",
              active === s.id ? "text-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {s.label}
          </motion.button>
        ))}
      </motion.div>
    </>
  )
}
