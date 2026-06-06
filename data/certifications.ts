export interface Certification {
  name: string
  issuer: string
  date: string
  score?: string
  topper?: boolean
  credential?: string
}

export const certifications: Certification[] = [
  {
    name: "Data Analytics with Python",
    issuer: "NPTEL · IIT Roorkee",
    date: "Jan–Apr 2025",
    score: "95%",
    topper: true,
    credential: "https://nptel.ac.in/noc/E_Certificate/linkedin/noc25-cs17/NPTEL25CS17S1153703756.jpg",
  },
  {
    name: "Social Networks",
    issuer: "NPTEL · IIT Madras",
    date: "Jan–Apr 2025",
    score: "88%",
    topper: true,
    credential: "https://nptel.ac.in/noc/E_Certificate/linkedin/noc25-cs65/NPTEL25CS65S553703863.jpg",
  },
  {
    name: "Practical Cyber Security",
    issuer: "NPTEL · IIT Kanpur",
    date: "Jul–Oct 2025",
    score: "94%",
    credential: "https://nptel.ac.in/noc/E_Certificate/linkedin/noc25-cs120/NPTEL25CS120S665404865.jpg",
  },
  {
    name: "Business Statistics",
    issuer: "NPTEL · IIT Roorkee",
    date: "Jan–Apr 2025",
    score: "91%",
    credential: "https://nptel.ac.in/noc/E_Certificate/linkedin/noc25-mg15/NPTEL25MG15S1253704604.jpg",
  },
  {
    name: "Conservation Geography",
    issuer: "NPTEL · IIT Kanpur",
    date: "Jul–Oct 2025",
    score: "99%",
    credential: "https://nptel.ac.in/noc/E_Certificate/linkedin/noc25-ge68/NPTEL25GE68S565404171.jpg",
  },
  {
    name: "Psychology of Learning",
    issuer: "NPTEL · IIT Kharagpur",
    date: "Jul–Oct 2024",
    score: "73%",
    credential: "https://nptel.ac.in/noc/E_Certificate/linkedin/noc24-hs117/NPTEL24HS117S450901438.jpg",
  },
]
