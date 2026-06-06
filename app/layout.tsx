import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://aaryanmahajan.example.com"),
  title: "Aaryan Mahajan — AI Systems Engineer & Backend Developer",
  description:
    "Portfolio of Aaryan Mahajan, an AI Systems Engineer and Backend Developer (NSUT CSE '26) building AI agents, LLM infrastructure, and distributed real-time systems.",
  keywords: [
    "Aaryan Mahajan",
    "AI Systems Engineer",
    "Backend Developer",
    "LLM Infrastructure",
    "AI Agents",
    "Distributed Systems",
    "NSUT",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: "Aaryan Mahajan" }],
  openGraph: {
    type: "website",
    title: "Aaryan Mahajan — AI Systems Engineer & Backend Developer",
    description:
      "AI agents, LLM infrastructure, and distributed real-time systems. Explore the work of Aaryan Mahajan.",
    siteName: "Aaryan Mahajan",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aaryan Mahajan — AI Systems Engineer & Backend Developer",
    description:
      "AI agents, LLM infrastructure, and distributed real-time systems. Explore the work of Aaryan Mahajan.",
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark bg-background ${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Aaryan Mahajan",
              jobTitle: "AI Systems Engineer",
              alumniOf: "Netaji Subhas University of Technology",
              knowsAbout: [
                "AI Agents",
                "LLM Infrastructure",
                "Backend Systems",
                "Distributed Architectures",
                "Quantitative Finance",
                "Real-Time Systems",
              ],
              sameAs: ["https://github.com/Aaryan123456679", "https://linkedin.com/in/aaryanmahajan"],
            }),
          }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
