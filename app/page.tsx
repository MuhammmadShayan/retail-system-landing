import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { IntegrationVisual } from "@/components/integration-visual"
import { FeaturesSection } from "@/components/features-section"
import { UnifiedFeatures } from "@/components/unified-features"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <IntegrationVisual />
        <FeaturesSection />
        <UnifiedFeatures />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
