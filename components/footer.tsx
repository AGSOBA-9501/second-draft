import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/history", label: "Our History" },
  { href: "/members", label: "Members Directory" },
  { href: "/gallery", label: "Photo Gallery" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
]

const resourceLinks = [
  { href: "/donate", label: "Donate" },
  { href: "/scholarship", label: "Scholarship" },
  { href: "/contact", label: "Contact Us" },
  { href: "#", label: "Constitution" },
  { href: "#", label: "Privacy Policy" },
]

const socialLinks = [
  { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
  { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-foreground font-serif font-bold text-xl">
                A
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-background">AGSOBA</p>
                <p className="text-xs text-background/70">Set 9501</p>
              </div>
            </Link>
            <p className="text-sm text-background/70 leading-relaxed mb-6">
              Abeokuta Grammar School Old Boys&apos; Association Set 9501 - United by heritage, bound by brotherhood.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-gold hover:text-foreground"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-background mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-background mb-4">Resources</h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-background mb-4">Stay Connected</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gold mt-0.5" />
                <div>
                  <p className="text-sm text-background/70">Email</p>
                  <a href="mailto:set9501@agsoba.org" className="text-sm text-background hover:text-gold">
                    set9501@agsoba.org
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gold mt-0.5" />
                <div>
                  <p className="text-sm text-background/70">Phone</p>
                  <a href="tel:+2348012345678" className="text-sm text-background hover:text-gold">
                    +234 801 234 5678
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold mt-0.5" />
                <div>
                  <p className="text-sm text-background/70">Location</p>
                  <p className="text-sm text-background">Abeokuta, Ogun State, Nigeria</p>
                </div>
              </div>
            </div>
            
            {/* Newsletter */}
            <div>
              <p className="text-sm text-background/70 mb-3">Subscribe to our newsletter</p>
              <form className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-background/10 border-background/20 text-background placeholder:text-background/50"
                />
                <Button type="submit" variant="secondary" size="sm">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/60">
            <p>&copy; {new Date().getFullYear()} AGSOBA Set 9501. All rights reserved.</p>
            <p className="font-serif italic">{'"The Fear of God is the Beginning of Wisdom"'}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
