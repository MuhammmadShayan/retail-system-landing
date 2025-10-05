import { Database, Users, RefreshCw, BarChart3, Shield } from "lucide-react"

export function UnifiedFeatures() {
  const features = [
    {
      icon: Database,
      title: "Centralized Inventory Management",
      description: "Track stock levels across all channels in real-time. Never oversell or run out of stock.",
    },
    {
      icon: Users,
      title: "Unified Customer Profiles",
      description: "Complete customer history across online and in-store purchases in one place.",
    },
    {
      icon: RefreshCw,
      title: "Real-Time Data Sync",
      description: "Instant synchronization of sales, inventory, and customer data across all platforms.",
    },
    {
      icon: BarChart3,
      title: "Omnichannel Sales Analytics",
      description: "Comprehensive reports and insights from all your sales channels combined.",
    },
    {
      icon: Shield,
      title: "Secure Cloud Backup",
      description: "Automatic backups and enterprise-grade security for all your business data.",
    },
  ]

  return (
    <section className="border-y border-border bg-secondary/50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold md:text-4xl">Unified Across All Platforms</h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">One system, unlimited possibilities</p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
