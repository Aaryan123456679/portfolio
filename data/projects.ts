export interface Project {
  id: string
  name: string
  blurb: string
  description: string
  technologies: string[]
  challenges: string[]
  impact: string
  features: string[]
  decisions: string[]
  github?: string
  demo?: string
  category: string
  year: string
  image: string
}

const GITHUB = "https://github.com/Aaryan123456679"

export const projects: Project[] = [
  {
    id: "team-builder",
    name: "Team Building Application",
    blurb: "A real-time collaboration backend supporting 50+ concurrent users with sub-150ms interaction latency.",
    description:
      "A production-grade real-time collaboration backend designed for team coordination workflows. Built to handle concurrent writes, maintain consistent state across clients, and deliver smooth interactive experiences under load.",
    technologies: ["TypeScript", "Node.js", "WebSockets", "Redis", "PostgreSQL", "Docker"],
    challenges: [
      "Maintaining consistent state across clients under concurrent write scenarios without data loss",
      "Optimizing event broadcasting pipelines to stay under 150ms interaction latency at peak concurrency",
      "Implementing conflict resolution that is correct under all orderings of concurrent operations",
    ],
    impact: "Sustained 50+ concurrent users with sub-150ms interaction latency and zero state divergence.",
    features: [
      "Real-time session synchronization with incremental state updates",
      "Conflict resolution engine for concurrent write scenarios",
      "Optimized event broadcasting and rendering pipeline",
      "Backpressure handling for high-frequency event streams",
    ],
    decisions: [
      "Used Redis pub/sub for low-latency cross-instance event fan-out",
      "Chose incremental state deltas over full snapshots to minimize payload size",
      "Implemented optimistic updates client-side with server reconciliation",
    ],
    github: GITHUB,
    demo: "https://team-a-holic.vercel.app/",
    category: "Real-Time Systems",
    year: "2025",
    image: "/projects/project-1.png",
  },
  {
    id: "ai-notes",
    name: "AI-Powered Note Taking App",
    blurb: "A backend-driven productivity platform with AI summarization and real-time sync for 100+ users.",
    description:
      "A full-stack productivity platform built around real-time data synchronization and AI-based content processing. The backend handles collaborative editing, role-aware access, and async AI summarization pipelines — reducing manual note-processing overhead significantly.",
    technologies: ["TypeScript", "Convex", "Clerk", "AI Summarization", "REST APIs", "WebSockets"],
    challenges: [
      "Orchestrating async AI summarization without blocking the real-time sync path",
      "Structuring role-aware access control across collaborative editing workflows",
      "Keeping sync latency low for 100+ concurrent users while running inference in the background",
    ],
    impact: "Reduced manual note processing time by 30% and supported real-time sync for 100+ active users.",
    features: [
      "Real-time data synchronization across collaborative sessions",
      "AI-based summarization pipelines with async execution",
      "Role-aware access control and collaborative editing workflows",
      "Secure authentication via Clerk with modular backend services",
    ],
    decisions: [
      "Used Convex for reactive backend queries to simplify sync complexity",
      "Decoupled AI summarization into a separate async worker to avoid latency spikes",
      "Structured permissions at the data layer rather than at the API boundary",
    ],
    github: GITHUB,
    demo: "https://jack-house.vercel.app/",
    category: "AI Infrastructure",
    year: "2024",
    image: "/projects/project-2.png",
  },
  {
    id: "messaging-app",
    name: "Real-Time Messaging Application",
    blurb: "A low-latency messaging backend with WebSockets, video via LiveKit, and 35% reduced message latency.",
    description:
      "A high-performance real-time messaging backend built for low-latency communication at scale. Handles message ordering, rate limiting, and backpressure for high-frequency traffic — with video signaling and session orchestration via LiveKit.",
    technologies: ["TypeScript", "Node.js", "WebSockets", "LiveKit", "Prisma", "PostgreSQL", "Redis"],
    challenges: [
      "Guaranteeing message ordering under high-frequency concurrent delivery",
      "Implementing backpressure handling without dropping messages or stalling producers",
      "Integrating LiveKit session orchestration alongside the WebSocket message path",
    ],
    impact: "Reduced end-to-end message latency by 35% through async queue re-architecture and optimized DB access.",
    features: [
      "Low-latency WebSocket messaging with guaranteed ordering",
      "Rate limiting and backpressure handling for high-frequency traffic",
      "Video signaling and session orchestration via LiveKit",
      "Optimized DB access layer using Prisma with connection pooling",
    ],
    decisions: [
      "Re-architected async queues to batch DB writes and reduce per-message round-trips",
      "Used Prisma's query engine for connection pooling to sustain throughput under load",
      "Separated signaling path from the message delivery path to avoid head-of-line blocking",
    ],
    github: GITHUB,
    category: "Real-Time Systems",
    year: "2024",
    image: "/projects/project-3.png",
  },
  {
    id: "rag-backend",
    name: "Agentic RAG Backend",
    blurb: "Production-grade agentic RAG on GCP serving semantic search over 100k+ enterprise documents.",
    description:
      "Designed and deployed at Fast Retailing (Japan). A production-grade RAG backend serving semantic search and intelligent document retrieval across 100k+ enterprise documents. Built async ingestion, chunking, embedding, and indexing pipelines — delivering system optimizations that saved 120+ engineering man-days/month.",
    technologies: ["Python", "GCP", "Vector Search", "Async Workers", "REST APIs", "MS-Graph API", "Embeddings", "Chunking"],
    challenges: [
      "Ingesting, chunking, and indexing 100k+ documents while minimizing retrieval latency",
      "Ensuring fault tolerance and correct retries under concurrent enterprise-scale access",
      "Migrating org-wide documentation from Confluence to SharePoint with zero data loss",
    ],
    impact: "Cut retrieval latency by 70% and saved 120+ engineering man-days/month across internal teams.",
    features: [
      "Agentic RAG serving semantic search over 100k+ enterprise docs",
      "Async ingestion, chunking, embedding, and indexing pipelines",
      "REST APIs with caching, retries, and timeout handling for fault tolerance",
      "Confluence → SharePoint migration via MS-Graph API",
    ],
    decisions: [
      "Used async workers for ingestion pipelines to avoid blocking retrieval traffic",
      "Implemented caching at the retrieval layer to absorb repeated queries",
      "Chose GCP-native vector search for tight integration with existing enterprise infra",
    ],
    github: GITHUB,
    category: "AI Infrastructure",
    year: "2025",
    image: "/projects/project-4.png",
  },
]
