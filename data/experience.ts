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
    role: "Software Engineering Intern",
    duration: "Jan 2026 – Present",
    location: "Gurugram",
    headline: "Built production iOS features for 3k+ users, integrating 20+ APIs and improving application performance.",
    contributions: [
      "Developed iOS features using Swift and SwiftUI, supporting 3k+ users across core application workflows.",
      "Built modular networking layers integrating 20+ REST APIs, reducing feature integration effort by 30%.",
      "Optimized API contracts and synchronization workflows with backend teams, reducing response latency by 25%.",
      "Integrated LLM-powered features for intelligent content generation and personalized user experiences.",
      "Improved responsiveness through asynchronous processing and caching, reducing redundant requests by 35%.",
    ],
    technologies: ["Swift", "SwiftUI", "REST APIs", "LLM Integration", "Async Processing", "Caching"],
    impact: "Reduced redundant API requests by 35% and response latency by 25% across 3k+ active users.",
  },
  {
    company: "Fast Retailing",
    role: "AI Agent Developer Intern",
    duration: "May 2025 – Jul 2025",
    location: "Japan (Onsite)",
    headline: "Designed and deployed backend knowledge systems handling large-scale enterprise documentation workflows.",
    contributions: [
      "Architected a production-grade agentic RAG backend on GCP, serving semantic search over 100k+ enterprise docs.",
      "Built ingestion, chunking, embedding, and indexing pipelines with async workers, improving retrieval latency by 70%.",
      "Implemented REST APIs with caching, retries, and timeout handling, ensuring fault tolerance under concurrent access.",
      "Migrated org-wide documentation from Confluence to SharePoint using MS-Graph API, improving data consistency.",
      "Delivered system optimizations saving 120+ engineering man-days/month across multiple internal teams.",
    ],
    technologies: ["Python", "GCP", "RAG", "Vector Search", "REST APIs", "MS-Graph API", "Async Workers", "Confluence", "SharePoint"],
    impact: "Saved 120+ engineering man-days/month and cut retrieval latency by 70% across enterprise knowledge systems.",
  },
  {
    company: "Zimyo",
    role: "Software Development Engineering Intern",
    duration: "May 2024 – Jul 2024",
    location: "Gurugram (Onsite)",
    headline: "Built and optimized backend services powering payroll and HR workflows at scale.",
    contributions: [
      "Designed and implemented RESTful backend services handling payroll computation and notifications.",
      "Built async background job pipelines for email and payroll processing, improving throughput by 30%.",
      "Optimized database queries, indexing strategies, and request handling to reduce response latency under peak load.",
      "Engineered pagination, filtering, and role-based access control across APIs.",
      "Shipped features via CI/CD pipelines with weekly releases and <5% regression rate.",
    ],
    technologies: ["REST APIs", "Async Processing", "PostgreSQL", "CI/CD", "RBAC", "Background Jobs"],
    impact: "Improved backend throughput by 30% and maintained <5% regression rate across weekly release cycles.",
  },
]
