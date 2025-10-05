import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="home" className="container mx-auto px-4 py-20 md:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left Column - Text Content */}
        <div className="flex flex-col justify-center">
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Sell Smarter with a Unified Retail System
          </h1>
          <p className="mt-6 text-pretty text-lg text-muted-foreground md:text-xl">
            eCommerce Website, POS Software, and Mobile App — All Connected. All Powerful.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button size="lg" className="gap-2">
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <Play className="h-4 w-4" />
              Explore Features
            </Button>
          </div>
        </div>

        {/* Right Column - Hero Image */}
        <div className="relative flex items-center justify-center">
          <div className="relative h-[400px] w-full md:h-[500px]">
            <Image
              src="/modern-retail-dashboard-showing-ecommerce-pos-and-.jpg"
              alt="Integrated retail system dashboard"
              fill
              className="rounded-lg object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
