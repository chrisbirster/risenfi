import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function NewsletterSection() {
  return (
    <section className="py-16 bg-deep-indigo/80">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-off-white">Fuel Your FIRE Journey</h2>
          <p className="text-off-white/80">
            Join thousands of readers getting weekly insights, strategies, and resources to accelerate your path to
            financial independence.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md">
            <Input
              type="email"
              placeholder="Your email address"
              className="bg-deep-indigo/50 border-electric-violet/30 text-off-white"
              required
            />
            <Button type="submit">Subscribe</Button>
          </form>
          <p className="text-sm text-off-white/60">No spam. Unsubscribe anytime.</p>
        </div>
        <div className="flex justify-center">
          {/* Campfire Illustration */}
          <div className="w-64 h-64 relative">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="150" r="40" fill="#1A103D" />
              <path
                d="M60,150 C60,130 80,120 100,120 C120,120 140,130 140,150"
                stroke="#7A3AED"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M100,80 C110,90 120,100 120,120 C120,140 110,150 100,150 C90,150 80,140 80,120 C80,100 90,90 100,80 Z"
                fill="#FF5E5B"
              />
              <path
                d="M90,70 C95,75 100,80 100,90 C100,100 95,105 90,105 C85,105 80,100 80,90 C80,80 85,75 90,70 Z"
                fill="#FF5E5B"
              />
              <path
                d="M110,70 C115,75 120,80 120,90 C120,100 115,105 110,105 C105,105 100,100 100,90 C100,80 105,75 110,70 Z"
                fill="#FF5E5B"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
