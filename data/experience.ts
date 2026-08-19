export interface Experience {
  company: string
  role: string
  duration: string
  location: string
  headline: string
  contributions: string[]
  technologies: string[]
  impact: string
}

export const experiences: Experience[] = [
  {
    company: "Editorialist",
    role: "Software Engineer",
    duration: "Jan 2026 – Present",
    location: "Gurugram, India · Full-time",
    headline: "Shipped 15+ production REST APIs for the Private Client platform and migrated a large production codebase to structured concurrency, cutting incident diagnosis time by ~60%.",
    contributions: [
      "Designed and shipped 15+ production REST APIs for the Private Client platform, owning contract design and end-to-end delivery.",
      "Cut backend latency on core endpoints by introducing targeted indexes, eliminating N+1 query patterns, and batching write operations.",
      "Reduced average incident diagnosis time by ~60% by building production observability: crash reporting, performance monitoring, and custom metrics pipelines.",
      "Migrated a large production codebase to an actor-based structured-concurrency model (Swift 5 to 6), eliminating shared-state data races.",
    ],
    technologies: ["Swift", "Structured Concurrency", "REST APIs", "PostgreSQL", "Observability", "Performance Monitoring"],
    impact: "Shipped 15+ production REST APIs, cut incident diagnosis time by ~60%, and eliminated shared-state data races via a Swift 5→6 concurrency migration.",
  },
  {
    company: "Fast Retailing",
    role: "AI Agent Developer Intern",
    duration: "May 2025 – Jul 2025",
    location: "Japan (Onsite)",
    headline: "Architected an agentic RAG backend on GCP, cutting end-to-end query latency 70% and saving 120+ engineering man-days/month.",
    contributions: [
      "Architected an agentic RAG backend on GCP, owning the retrieval pipeline end-to-end over 100k+ enterprise docs.",
      "Cut end-to-end query latency 70% (from 217s to 65s) by parallelizing ingestion, embedding, and indexing with async workers.",
      "Migrated org-wide documentation from Confluence to SharePoint via the MS Graph API, improving data consistency.",
      "Delivered system optimizations saving 120+ engineering man-days/month across multiple internal teams.",
    ],
    technologies: ["Python", "GCP", "RAG", "Async Workers", "REST APIs", "MS Graph API", "Confluence", "SharePoint"],
    impact: "Cut end-to-end query latency 70% (217s → 65s) and saved 120+ engineering man-days/month across internal teams.",
  },
  {
    company: "Zimyo",
    role: "Software Development Engineering Intern",
    duration: "May 2024 – Jul 2024",
    location: "Gurugram, India (Onsite)",
    headline: "Designed a query layer and snapshot-based aggregation view over a sharded distributed payroll backend, owning 3 backend modules end-to-end.",
    contributions: [
      "Designed a query layer and snapshot-based aggregation view over a sharded distributed payroll backend.",
      "Built async background job pipelines for email and payroll processing, improving throughput by 30%.",
      "Owned end-to-end delivery of 3 backend modules, including feature-flag-driven rollout control.",
      "Shipped features via CI/CD pipelines with weekly releases and a less than 5% regression rate.",
    ],
    technologies: ["REST APIs", "Distributed Systems", "PostgreSQL", "Async Processing", "CI/CD", "Feature Flags"],
    impact: "Improved backend throughput by 30% and maintained a less than 5% regression rate across weekly release cycles while owning 3 backend modules end-to-end.",
  },
]
