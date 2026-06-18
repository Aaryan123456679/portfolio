import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { AchievementsSection } from "@/components/achievements-section"
import { ProjectsSection } from "@/components/projects-section"
import { ExperienceSection } from "@/components/experience-section"
import { EducationSection } from "@/components/education-section"
import { CertificationsSection } from "@/components/certifications-section"
import { WritingSection } from "@/components/writing-section"
import { ResumeSection } from "@/components/resume-section"
import { ContactSection, SiteFooter } from "@/components/contact-section"

export default function Page() {
  return (
    <main className="min-h-screen scroll-smooth">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <AchievementsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <WritingSection />
      <ResumeSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
