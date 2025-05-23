"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HeroSection() {
  const flameRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useRef(false)

  useEffect(() => {
    // Check for reduced motion preference
    prefersReducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (flameRef.current && !prefersReducedMotion.current) {
      // Simple animation for the flame
      const flame = flameRef.current
      flame.classList.add("animate-flame-flicker")
    }
  }, [])

  return (
    <section className="relative min-h-screen pt-20 flex items-center grain-overlay">
      <div className="absolute inset-0 hero-gradient"></div>
      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-off-white leading-tight">
            Ignite Your Financial Freedom.
          </h1>
          <p className="text-xl md:text-2xl text-off-white/90 max-w-xl">
            Break free from the 9-to-5 grind and build multiple income streams on your path to financial independence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/articles">Start the Journey</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <div ref={flameRef} className="w-64 h-64 md:w-80 md:h-80 relative">
            {/* SVG Flame Animation */}
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="flame-gradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                  <stop offset="0%" stopColor="#FF5E5B" />
                  <stop offset="100%" stopColor="#7A3AED" />
                </radialGradient>
              </defs>
              <path
                d="M100,20 C120,40 150,60 150,100 C150,150 120,180 100,180 C80,180 50,150 50,100 C50,60 80,40 100,20 Z"
                fill="url(#flame-gradient)"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
