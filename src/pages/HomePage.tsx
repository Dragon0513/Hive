import {
  AboutSection,
  BlogSection,
  ContactSection,
  HeroSection,
  ProjectsSection,
  StatsBar,
} from '@/components/sections/homepage'
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll'

export function HomePage() {
  useRevealOnScroll()

  return (
    <main className="relative z-[1]">
      <HeroSection />
      <StatsBar />
      <AboutSection />
      <ProjectsSection />
      <BlogSection />
      <ContactSection />
    </main>
  )
}
