import { Cloud, Globe, Monitor, Smartphone } from "lucide-react"

export function IntegrationVisual() {
  return (
    <section id="integration" className="border-y border-border bg-secondary/50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold md:text-4xl">Everything Connected in Real-Time</h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            One unified platform that syncs inventory, sales, customers, and reports across all channels
          </p>
        </div>

        {/* Integration Diagram */}
        <div className="mt-16 flex flex-col items-center">
          <div className="relative w-full max-w-4xl">
            {/* Center Hub */}
            <div className="flex justify-center">
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-primary bg-card">
                <Cloud className="h-12 w-12 text-primary" />
                <span className="mt-2 text-sm font-medium">Cloud Sync</span>
              </div>
            </div>

            {/* Connected Platforms */}
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {/* eCommerce */}
              <div className="group relative flex flex-col items-center">
                <div className="absolute -top-6 h-6 w-0.5 bg-border md:hidden" />
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-border bg-card transition-colors group-hover:border-primary">
                  <Globe className="h-10 w-10 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">eCommerce Website</h3>
                <p className="mt-2 text-center text-sm text-muted-foreground">Online store with real-time inventory</p>
              </div>

              {/* POS Desktop */}
              <div className="group relative flex flex-col items-center">
                <div className="absolute -top-6 h-6 w-0.5 bg-border md:hidden" />
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-border bg-card transition-colors group-hover:border-primary">
                  <Monitor className="h-10 w-10 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">POS Desktop</h3>
                <p className="mt-2 text-center text-sm text-muted-foreground">Powerful in-store point of sale</p>
              </div>

              {/* Mobile App */}
              <div className="group relative flex flex-col items-center">
                <div className="absolute -top-6 h-6 w-0.5 bg-border md:hidden" />
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-border bg-card transition-colors group-hover:border-primary">
                  <Smartphone className="h-10 w-10 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">Mobile App</h3>
                <p className="mt-2 text-center text-sm text-muted-foreground">Sell anywhere with mobile POS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
