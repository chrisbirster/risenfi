import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Twitter, Instagram, Youtube, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-deep-indigo border-t border-electric-violet/20 pt-12 pb-6">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-off-white">Join the FIRE Movement</h3>
            <p className="text-off-white/80">
              Get weekly tips, tools, and resources to accelerate your path to financial independence.
            </p>
            <div className="flex gap-2 max-w-md">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-deep-indigo/50 border-electric-violet/30 text-off-white"
              />
              <Button>Subscribe</Button>
            </div>
            <p className="text-sm text-off-white/60">We respect your privacy. Unsubscribe at any time.</p>
          </div>

          {/* Sitemap & Social */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-heading font-bold text-off-white">Sitemap</h4>
              <nav className="flex flex-col gap-2">
                <Link href="/" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  Home
                </Link>
                <Link href="/articles" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  Articles
                </Link>
                <Link href="/podcast" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  Podcast
                </Link>
                <Link href="/videos" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  Videos
                </Link>
                <Link href="/about" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  About
                </Link>
              </nav>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-heading font-bold text-off-white">Connect</h4>
              <div className="flex gap-4">
                <Link href="#" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  <Twitter className="h-5 w-5" />
                  <span className="sr-only">Twitter</span>
                </Link>
                <Link href="#" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </Link>
                <Link href="#" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  <Youtube className="h-5 w-5" />
                  <span className="sr-only">YouTube</span>
                </Link>
                <Link href="#" className="text-off-white/80 hover:text-electric-violet transition-colors">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
              </div>
              <div className="pt-4">
                <h4 className="text-lg font-heading font-bold text-off-white">Resources</h4>
                <nav className="flex flex-col gap-2 mt-2">
                  <Link href="#" className="text-off-white/80 hover:text-electric-violet transition-colors">
                    FIRE Calculator
                  </Link>
                  <Link href="#" className="text-off-white/80 hover:text-electric-violet transition-colors">
                    Free Guides
                  </Link>
                  <Link href="#" className="text-off-white/80 hover:text-electric-violet transition-colors">
                    Recommended Tools
                  </Link>
                </nav>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-electric-violet/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-off-white/60">© {new Date().getFullYear()} Rise N FI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-off-white/60 hover:text-electric-violet transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-off-white/60 hover:text-electric-violet transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
