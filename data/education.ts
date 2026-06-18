export interface Education {
  institution: string
  degree: string
  field: string
  duration: string
  location: string
  cgpa: string
  highlights: string[]
}

export const education: Education[] = [
  {
    institution: "Netaji Subhas University of Technology",
    degree: "B.Tech",
    field: "Computer Science & Engineering",
    duration: "Nov 2022 – Present",
    location: "New Delhi, India",
    cgpa: "8.53",
    highlights: [
      "CGPA: 8.53 — consistently strong academic performance in CS fundamentals",
      "Vice President of IEEE NSUT Chapter — led 200+ members across 5 technical verticals",
      "Active in competitive programming, systems projects, and AI research initiatives",
    ],
  },
]
