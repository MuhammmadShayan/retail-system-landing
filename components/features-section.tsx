import {
  ShoppingBag,
  CreditCard,
  Users,
  Tag,
  Receipt,
  Scan,
  UserCog,
  WifiOff,
  Smartphone,
  Package,
  Clock,
  Wifi,
} from "lucide-react"

export function FeaturesSection() {
  const platforms = [
    {
      title: "eCommerce Website",
      icon: ShoppingBag,
      features: [
        { icon: Package, text: "Product Catalog Management" },
        { icon: CreditCard, text: "Online Orders & Payments" },
        { icon: Users, text: "Customer Accounts & Loyalty" },
        { icon: Tag, text: "Discount & Promo Management" },
      ],
    },
    {
      title: "POS Desktop Software",
      icon: Receipt,
      features: [
        { icon: Receipt, text: "Billing & Invoicing" },
        { icon: Scan, text: "Barcode Scanning" },
        { icon: UserCog, text: "Staff Management" },
        { icon: WifiOff, text: "Offline Mode" },
      ],
    },
    {
      title: "POS Mobile App",
      icon: Smartphone,
      features: [
        { icon: Smartphone, text: "Mobile Checkout" },
        { icon: Package, text: "Real-time Inventory Lookup" },
        { icon: Clock, text: "Order History" },
        { icon: Wifi, text: "Works Online & Offline" },
      ],
    },
  ]

  return (
    <section id="features" className="container mx-auto px-4 py-20">
      <div className="text-center">
        <h2 className="text-balance text-3xl font-bold md:text-4xl">Powerful Features for Every Platform</h2>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          Complete tools to run your retail business efficiently
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {platforms.map((platform) => (
          <div
            key={platform.title}
            className="rounded-lg border border-border bg-card p-8 transition-colors hover:border-primary/50"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <platform.icon className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mt-6 text-xl font-semibold">{platform.title}</h3>
            <ul className="mt-6 space-y-4">
              {platform.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <feature.icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-sm text-muted-foreground">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
