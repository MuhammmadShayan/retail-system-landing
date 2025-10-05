import { ShoppingCart, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "Updates", "Beta Program"],
    Company: ["About Us", "Blog", "Careers", "Press Kit", "Partners"],
    Resources: ["Documentation", "Help Center", "Community", "Contact", "Status"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  }

  return (
    <footer id="contact" className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="#home" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <ShoppingCart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">RetailSync</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The complete unified retail system for modern businesses. Sell smarter with integrated eCommerce, POS, and
              mobile solutions.
            </p>
            <div className="mt-6 flex gap-4">
              <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
              <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold">{category}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 border-t border-border pt-12">
          <div className="mx-auto max-w-md">
            <h3 className="text-center font-semibold">Stay Updated</h3>
            <p className="mt-2 text-center text-sm text-muted-foreground">
              Get the latest updates and retail insights delivered to your inbox
            </p>
            <form className="mt-4 flex gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-1" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
            <p>© 2025 RetailSync. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-foreground">
                Email: contact@retailsync.com
              </Link>
              <Link href="#" className="hover:text-foreground">
                Phone: +1 (555) 123-4567
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
