import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "RetailSync transformed our business. The seamless integration between our online store and physical locations has increased our efficiency by 40%.",
      author: "Sarah Johnson",
      role: "Owner, Fashion Boutique",
      avatar: "/professional-woman-diverse.png",
      initials: "SJ",
    },
    {
      quote:
        "The real-time inventory sync is a game-changer. We never have to worry about overselling or manual stock updates anymore.",
      author: "Michael Chen",
      role: "Manager, Electronics Store",
      avatar: "/professional-man.jpg",
      initials: "MC",
    },
    {
      quote:
        "Best investment we made for our retail chain. The mobile app lets our staff help customers anywhere in the store.",
      author: "Emily Rodriguez",
      role: "CEO, Home Goods Chain",
      avatar: "/professional-woman-ceo.png",
      initials: "ER",
    },
  ]

  const logos = [
    { name: "TechMart", width: 120 },
    { name: "StyleHub", width: 100 },
    { name: "FreshMarket", width: 140 },
    { name: "UrbanWear", width: 110 },
  ]

  return (
    <section id="testimonials" className="container mx-auto px-4 py-20">
      <div className="text-center">
        <h2 className="text-balance text-3xl font-bold md:text-4xl">Trusted by Retailers Worldwide</h2>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">See what our customers have to say</p>
      </div>

      {/* Testimonials Grid */}
      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="flex flex-col rounded-lg border border-border bg-card p-8">
            <Quote className="h-8 w-8 text-primary/20" />
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{testimonial.quote}</p>
            <div className="mt-6 flex items-center gap-4">
              <Avatar>
                <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.author} />
                <AvatarFallback>{testimonial.initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Company Logos */}
      <div className="mt-16 border-t border-border pt-16">
        <p className="text-center text-sm text-muted-foreground">Powering retail businesses of all sizes</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-12">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex h-12 items-center justify-center text-xl font-bold text-muted-foreground/50"
              style={{ width: logo.width }}
            >
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
