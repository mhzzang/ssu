import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CurriculumSection } from "@/components/curriculum-section"
import { FacultySection } from "@/components/faculty-section"
import { NewsSection } from "@/components/news-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <CurriculumSection />
      <FacultySection />
      <NewsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
