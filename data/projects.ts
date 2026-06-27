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
  id: "aqueduct",
  name: "Aqueduct",
  blurb: "A distributed durable task queue and scheduling engine built on PostgreSQL — no Redis, RabbitMQ, or external coordination required.",
  description:
    "Aqueduct is a distributed task queue and scheduler built in Go using PostgreSQL as the sole coordination layer. It leverages SELECT ... FOR UPDATE SKIP LOCKED, lease-based dispatch, heartbeat recovery, and atomic cron claims to guarantee durable execution without Redis or RabbitMQ. Validated through chaos testing with real SIGKILL failures, it achieved zero job loss across 100k jobs while scaling dispatch throughput to 686 jobs/sec.",
  technologies: ["Go", "PostgreSQL", "pgx", "chi", "Prometheus", "Next.js", "React", "TypeScript"],
  challenges: [
    "Guaranteeing no job loss despite worker crashes using only PostgreSQL transactional guarantees",
    "Implementing lease recovery and exactly-once cron execution without external coordination services",
    "Validating correctness through chaos tests using real SIGKILL process failures across multiple replicas",
  ],
  impact: "Processed 100k jobs with zero loss across 117 random SIGKILL failures, scaling dispatch from 557→686 jobs/sec with just 0.10% redelivery overhead.",
  features: [
    "Distributed dispatcher using SKIP LOCKED with lease-based execution and heartbeat recovery",
    "Exactly-once cron scheduling through atomic conditional claims backed entirely by PostgreSQL",
    "Chaos-testing harness running real OS processes with random SIGKILL fault injection",
    "Production dashboard with Prometheus metrics, live scheduling, and throughput monitoring",
  ],
  decisions: [
    "Used PostgreSQL as the coordination layer instead of Redis, RabbitMQ, or ZooKeeper",
    "Relied on transactional row locking rather than application-level distributed locks",
    "Validated reliability using real process failures instead of simulated crash scenarios",
  ],
  github: "https://github.com/Aaryan123456679/Aqueduct",
  demo: "https://aqueduct-blue.vercel.app",
  category: "Distributed Systems",
  year: "2026",
  image: "/projects/project-7.png",
},
  {
    id: "contextos",
    name: "ContextOS",
    blurb: "A learned context selection policy that beats SOTA token compression — outperforms LLMLingua-2 at every reduction level.",
    description:
      "ContextOS trains a GradientBoosting selection policy (13 signals, 777 params) on HotpotQA + MuSiQue with GroupKFold cross-validation to decide which retrieved context to keep before it hits the LLM. It outperforms LLMLingua-2 — the prior state of the art in token compression — at every reduction level, gaining +5.5 to +17.4 F1 points across 55–85% compression. Backed by a FastAPI + Qdrant RAG backend with hybrid retrieval and ROI cross-encoder scoring for sub-millisecond learned inference.",
    technologies: ["Python", "FastAPI", "Qdrant", "GradientBoosting", "Hybrid Retrieval", "Cross-Encoder", "RAG"],
    challenges: [
      "Designing a 13-signal feature set that generalizes across HotpotQA and MuSiQue without overfitting to either",
      "Beating LLMLingua-2 at every compression level rather than just on average, validated via GroupKFold CV",
      "Keeping learned inference at sub-millisecond latency so the policy doesn't become the retrieval bottleneck",
    ],
    impact: "56.8% mean token reduction across 10k scenarios (92.7M tokens saved) with 0.863 gold-fact recall and 0.92 answer similarity.",
    features: [
      "GradientBoosting context selection policy (13 signals, 777 params) trained with GroupKFold CV",
      "Outperforms LLMLingua-2 (SOTA) by +5.5 to +17.4 F1 points across 55–85% compression levels",
      "FastAPI + Qdrant RAG backend with hybrid retrieval and ROI cross-encoder scoring",
      "Sub-millisecond learned inference for context selection at request time",
    ],
    decisions: [
      "Chose GradientBoosting over a neural selector for fast, interpretable sub-ms inference",
      "Used GroupKFold CV to prevent leakage between question groups during evaluation",
      "Benchmarked directly against LLMLingua-2 at matched compression ratios rather than aggregate scores",
    ],
    github: "https://github.com/Aaryan123456679/ContextOS",
    demo: "https://context-os-kappa.vercel.app/chat/6fc29d9f-e02f-463c-8ea8-5058701ef28a",
    category: "AI Infrastructure",
    year: "2026",
    image: "/projects/project-6.png",
  },
  {
    id: "ai-console",
    name: "Multi-Tenant AI Console",
    blurb: "Sandboxed code execution & universal connector system with E2B Firecracker microVMs and AES-256 credential encryption.",
    description:
      "A production-grade multi-tenant AI console built on Hono + Supabase. Each tenant gets isolated Firecracker microVM sandboxes with scoped Postgres RLS, an agentic workflow engine with Gemini-based intent classification and AsyncGenerator SSE streaming, and a universal connector system that auto-discovers API auth types, encrypts credentials at rest with AES-256, and injects verified endpoints into agent context.",
    technologies: ["TypeScript", "Hono", "Supabase", "E2B Firecracker", "Gemini", "AES-256", "RBAC", "SSE Streaming", "Postgres RLS"],
    challenges: [
      "Isolating tenant execution environments with full filesystem and network sandboxing at low cold-start latency",
      "Building an LLM-driven connector system that correctly infers API auth types and injects credentials safely",
      "Enforcing per-user model quotas and token-bucket rate limiting across 8 concurrent sandbox slots",
    ],
    impact: "Full multi-tenant isolation with 8 concurrent sandboxes, RBAC middleware, and AES-256 credential encryption.",
    features: [
      "E2B Firecracker microVM sandboxes with tenant-scoped Postgres RLS",
      "Agentic workflow engine with Gemini intent classification and AsyncGenerator SSE streaming",
      "Universal connector discovery — LLM infers API auth type and encrypts credentials at rest with AES-256",
      "Per-user model quotas, RBAC middleware, and token-bucket rate limiting for 8 concurrent sandboxes",
    ],
    decisions: [
      "Chose E2B Firecracker over Docker for sub-100ms cold-start isolation per tenant",
      "Used Supabase RLS to enforce tenant data boundaries at the database layer",
      "Decoupled connector discovery from agent execution to allow async credential verification",
    ],
    github: `${GITHUB}/Dev01`,
    demo: "https://dev01-frontend.onrender.com/",
    category: "AI Infrastructure",
    year: "2025",
    image: "/projects/project-5.png",
  },
  {
    id: "team-builder",
    name: "Multiplayer Collaborative Whiteboard",
    blurb: "CRDT-backed shared canvas with multi-user presence engine — conflict-free layer sync at 16ms.",
    description:
      "A real-time multiplayer canvas built on Liveblocks with CRDT-backed shared state for conflict-free layer synchronization. Supports multi-user presence with cursor broadcasting and pressure-sensitive freehand drafts at 16ms intervals, spatial intersection detection across heterogeneous layers, and collaborative undo/redo with shared branching history.",
    technologies: ["TypeScript", "Next.js", "Liveblocks", "CRDT", "WebSockets", "Canvas API"],
    challenges: [
      "Maintaining conflict-free shared state across concurrent layer edits without operational transforms",
      "Broadcasting cursor positions and pressure-sensitive freehand data at 16ms without saturating the presence channel",
      "Implementing collaborative undo/redo with a shared branching history across all active users",
    ],
    impact: "Conflict-free real-time canvas sync with presence engine broadcasting cursor positions at 16ms intervals.",
    features: [
      "CRDT-backed shared state for conflict-free layer synchronization",
      "Multi-user presence engine with cursor positions and pressure-sensitive freehand drafts at 16ms",
      "Spatial intersection detection and drag across heterogeneous layers with geometric bound box computation",
      "Collaborative undo/redo with shared branching history and optimized presence subscriptions",
    ],
    decisions: [
      "Used Liveblocks CRDT primitives instead of OT to eliminate server-side conflict resolution",
      "Throttled presence broadcasts to 16ms to match display refresh without over-subscribing the channel",
      "Stored layer history as an immutable append-only log to support branching undo across users",
    ],
    github: `${GITHUB}/team-a-holic`,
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
    name: "Real-Time Multi-Channel Messaging Platform",
    blurb: "Socket.io broadcasting with 3-tier RBAC moderation, Jitsi WebRTC video, and cursor-based infinite scroll.",
    description:
      "A full-featured real-time messaging platform with channel-keyed Socket.io event broadcasting and automatic fallback to 1s polling on WebSocket disconnection. Features cursor-based infinite scroll pagination via TanStack, 3-tier RBAC with role-aware content moderation using soft-delete tombstoning, and integrated Jitsi WebRTC video channels with UploadThing CDN for attachments.",
    technologies: ["TypeScript", "Node.js", "Socket.io", "TanStack Query", "Jitsi WebRTC", "Prisma", "PostgreSQL", "UploadThing"],
    challenges: [
      "Implementing automatic fallback from WebSocket to long-polling without dropping in-flight messages",
      "Building cursor-based pagination that stays consistent as new messages arrive concurrently",
      "Enforcing 3-tier RBAC moderation without hard-deleting messages to preserve audit trails",
    ],
    impact: "Sub-second message delivery with graceful degradation fallback and role-aware content moderation.",
    features: [
      "Channel-keyed Socket.io broadcasting with automatic 1s polling fallback on disconnect",
      "Cursor-based infinite scroll pagination via TanStack, loading message history on scroll-to-top",
      "3-tier RBAC with role-aware moderation — soft-delete via content tombstoning",
      "Jitsi WebRTC video channels and UploadThing CDN for attachments with Prisma cascade delete",
    ],
    decisions: [
      "Used Socket.io's built-in transport fallback rather than a custom polling layer",
      "Chose cursor-based pagination over offset-based to handle live message inserts without page drift",
      "Implemented tombstoning over hard-delete to support audit log and moderation review",
    ],
    github: `${GITHUB}/Homis`,
    demo: "https://homis.onrender.com",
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
