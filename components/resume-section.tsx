"use client"

import { Download, FileText, ExternalLink } from "lucide-react"
import { Reveal, SectionHeading } from "@/components/reveal"
import { profile } from "@/data/profile"

export function ResumeSection() {
  return (
    <section id="resume" className="relative scroll-mt-24 py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg-sm opacity-20" />

      <div className="relative mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Resume"
          title="The full picture"
          description="Preview the resume inline or grab a copy to keep."
        />

        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-2xl">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 border-b border-border/40 bg-secondary/20 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <FileText className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{profile.name} — Resume</p>
                  <p className="font-mono text-xs text-muted-foreground/60">PDF · Latest version</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-background/60 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open</span>
                </a>
                <a
                  href={profile.resumePath}
                  download
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_20px_oklch(0.82_0.17_85/0.35)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>

            {/* PDF viewer */}
            <object
              data={profile.resumePath}
              type="application/pdf"
              className="h-[72vh] w-full"
              aria-label={`${profile.name} resume`}
            >
              <div className="flex h-72 flex-col items-center justify-center gap-5 p-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/8 text-primary">
                  <FileText className="h-7 w-7" />
                </div>
                <p className="text-muted-foreground">
                  Your browser can&apos;t display the embedded PDF.
                </p>
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border/60 px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open in new tab
                </a>
              </div>
            </object>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
