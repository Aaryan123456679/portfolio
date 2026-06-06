export interface SkillGroup {
  category: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["C++", "Python", "TypeScript", "JavaScript", "Swift", "SQL", "Java"],
  },
  {
    category: "Backend & APIs",
    items: ["REST APIs", "WebSockets", "Async Processing", "Distributed Systems", "CI/CD", "RBAC"],
  },
  {
    category: "AI / ML",
    items: ["RAG", "Agentic Systems", "LLM Integration", "Vector Search", "Embeddings", "n8n", "Airflow"],
  },
  {
    category: "Infra & Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Redis", "Docker", "GCP", "Linux"],
  },
]

// Tech labels for the 3D orbiting tech-stack scene
export const orbitingTech: string[] = [
  "Python",
  "TypeScript",
  "Swift",
  "C++",
  "GCP",
  "Docker",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "WebSockets",
]
