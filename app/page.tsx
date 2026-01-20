import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutPreview } from "@/components/about-preview"
import { GalleryPreview } from "@/components/gallery-preview"
import { EventsPreview } from "@/components/events-preview"
import { MembersPreview } from "@/components/members-preview"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <AboutPreview />
        <GalleryPreview />
        <MembersPreview />
        <EventsPreview />
      </main>
      <Footer />
    </div>
  )
}
