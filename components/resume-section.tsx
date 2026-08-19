"use client"

import { Download } from "lucide-react"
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
          <object
            data={`${profile.resumePath}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
            type="application/pdf"
            className="mx-auto block aspect-[210/297] w-full max-w-3xl border-0 outline-none"
            aria-label={`${profile.name} resume`}
          >
            <div className="flex h-72 flex-col items-center justify-center gap-5 p-10 text-center text-muted-foreground">
              Your browser can&apos;t display the embedded PDF.
            </div>
          </object>

          <div className="mt-8 flex justify-center">
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:shadow-[0_0_20px_oklch(0.82_0.17_85/0.35)]"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
