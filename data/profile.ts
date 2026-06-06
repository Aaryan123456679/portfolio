export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface Profile {
  name: string
  title: string
  subtitle: string
  tagline: string
  intro: string
  philosophy: string
  interests: string[]
  domains: string[]
  building: string[]
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  resumePath: string
}

export const profile: Profile = {
  name: "Aaryan Mahajan",
  title: "Software Engineer & AI Systems Builder",
  subtitle: "Backend Developer · NSUT CSE '26",
  tagline: "Building intelligent backends at the intersection of AI agents, distributed systems, and real-world scale.",
  intro:
    "I'm a software engineer who enjoys designing systems that work under pressure. My work spans agentic RAG backends, iOS product engineering, and the distributed infrastructure that keeps them reliable at scale.",
  philosophy:
    "Great engineering is invisible — fast, resilient, and obvious in hindsight. I optimize for systems that are simple to reason about, measurable end-to-end, and built to survive failure gracefully. Shipped code beats perfect design.",
  interests: [
    "AI Agents",
    "RAG Systems",
    "Backend Engineering",
    "Distributed Systems",
    "iOS Development",
    "Real-Time Systems",
  ],
  domains: [
    "Software Engineering",
    "AI / ML Systems",
    "Backend Engineering",
    "iOS Development",
    "Distributed Systems",
  ],
  building: [
    "Production-grade agentic RAG backends serving semantic search over enterprise docs",
    "High-throughput backend services handling payroll, HR workflows, and real-time sync",
    "iOS features with modular networking layers integrated across 20+ REST APIs",
    "Real-time collaboration backends with sub-150ms latency under concurrent load",
  ],
  location: "New Delhi, India",
  email: "aaryanmhjn@gmail.com",
  phone: "+91-9810381171",
  github: "https://github.com/Aaryan123456679",
  linkedin: "https://linkedin.com/in/aaryanmahajan",
  resumePath: "/aaryan-mahajan-resume.pdf",
}

export const socials: SocialLink[] = [
  { label: "Email",    href: "mailto:aaryanmhjn@gmail.com",                  handle: "aaryanmhjn@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/aaryanmahajan",        handle: "in/aaryanmahajan" },
  { label: "GitHub",   href: "https://github.com/Aaryan123456679",           handle: "@Aaryan123456679" },
  { label: "Phone",    href: "tel:+919810381171",                             handle: "+91-9810381171" },
]
