"use client"

import { Input } from "@/components/ui/input"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { formatDate, calculateReadingTime } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Share2, MessageSquare, ThumbsUp } from "lucide-react"
import NewsletterSection from "@/components/newsletter-section"

// Mock article data for demonstration
const article = {
  slug: "getting-started-with-fire",
  title: "Getting Started with FIRE: Your First Steps to Financial Independence",
  excerpt:
    "Learn the fundamental principles of the FIRE movement and how to begin your journey to financial independence.",
  coverImage: "/placeholder.svg?height=600&width=1200",
  date: "2023-05-15",
  author: {
    name: "Alex Morgan",
    avatar: "/placeholder.svg?height=100&width=100",
    bio: "Personal finance expert and FIRE enthusiast. Achieved financial independence at 38.",
  },
  tags: ["Basics", "Budgeting"],
  content: `
    <p>The FIRE (Financial Independence, Retire Early) movement has gained significant traction in recent years, especially among millennials and Gen Z who are looking to break free from the traditional 9-to-5 grind and achieve financial freedom on their own terms.</p>
    
    <h2>What is FIRE?</h2>
    <p>At its core, FIRE is about achieving financial independence—having enough income from investments to cover your living expenses without needing to work for money. The "retire early" part doesn't necessarily mean stopping work altogether; rather, it means having the freedom to pursue work that fulfills you without being tied to a paycheck.</p>
    
    <h2>The Basic Formula</h2>
    <p>The FIRE formula is simple in theory:</p>
    <ol>
      <li>Increase your income</li>
      <li>Reduce your expenses</li>
      <li>Invest the difference</li>
      <li>Achieve financial independence when your investments can support your lifestyle</li>
    </ol>
    
    <h2>Understanding Your FIRE Number</h2>
    <p>Your FIRE number is the amount of money you need to have invested to live off the returns indefinitely. The most common rule of thumb is the 4% rule, which suggests that you can withdraw 4% of your portfolio value in the first year of retirement, and then adjust that amount for inflation each subsequent year.</p>
    
    <p>To calculate your FIRE number, multiply your annual expenses by 25:</p>
    <pre>FIRE Number = Annual Expenses × 25</pre>
    
    <p>For example, if you spend $40,000 per year, your FIRE number would be $1,000,000.</p>
    
    <h2>First Steps to FIRE</h2>
    <h3>1. Track Your Spending</h3>
    <p>You can't optimize what you don't measure. Start by tracking every dollar you spend for at least three months to get a clear picture of your spending habits.</p>
    
    <h3>2. Create a Budget</h3>
    <p>Based on your spending analysis, create a budget that aligns with your FIRE goals. Focus on reducing expenses in categories where you're spending more than necessary.</p>
    
    <h3>3. Build an Emergency Fund</h3>
    <p>Before investing heavily, make sure you have 3-6 months of living expenses saved in a high-yield savings account. This will prevent you from having to sell investments in case of an emergency.</p>
    
    <h3>4. Eliminate High-Interest Debt</h3>
    <p>Pay off high-interest debt like credit cards before focusing on investments. The interest you're paying on debt is likely higher than what you'd earn from investments.</p>
    
    <h3>5. Maximize Retirement Accounts</h3>
    <p>Take advantage of tax-advantaged retirement accounts like 401(k)s, IRAs, and HSAs. If your employer offers a 401(k) match, contribute at least enough to get the full match—it's free money!</p>
    
    <h3>6. Develop Additional Income Streams</h3>
    <p>Look for ways to increase your income through side hustles, freelancing, or passive income sources. The more you earn, the more you can invest.</p>
    
    <h2>Different FIRE Approaches</h2>
    <p>There are several variations of FIRE to consider:</p>
    <ul>
      <li><strong>Lean FIRE:</strong> Living frugally with minimal expenses</li>
      <li><strong>Fat FIRE:</strong> Maintaining a more luxurious lifestyle in retirement</li>
      <li><strong>Barista FIRE:</strong> Working part-time to cover some expenses while your investments grow</li>
      <li><strong>Coast FIRE:</strong> Having enough invested that you only need to cover current expenses without adding to investments</li>
    </ul>
    
    <h2>The Psychological Aspect</h2>
    <p>FIRE isn't just about numbers—it's also about mindset. Cultivate a healthy relationship with money, focus on what truly brings you joy, and remember that the journey to FIRE is a marathon, not a sprint.</p>
    
    <h2>Conclusion</h2>
    <p>Starting your FIRE journey may seem daunting, but remember that every step you take brings you closer to financial independence. Begin with small changes, stay consistent, and watch as your financial freedom grows over time.</p>
  `,
  nextArticle: {
    slug: "passive-income-strategies",
    title: "5 Passive Income Strategies That Actually Work in 2023",
  },
  prevArticle: {
    slug: "fire-calculator-guide",
    title: "How to Use a FIRE Calculator to Plan Your Financial Independence",
  },
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showCTA, setShowCTA] = useState(false)
  const [claps, setClaps] = useState(42)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.body.offsetHeight - window.innerHeight
      const scrollPercent = scrollTop / docHeight
      setScrollProgress(scrollPercent * 100)

      // Show CTA after 35% scroll
      if (scrollPercent > 0.35 && !showCTA) {
        setShowCTA(true)
      } else if (scrollPercent <= 0.35 && showCTA) {
        setShowCTA(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [showCTA])

  const readingTime = calculateReadingTime(article.content)

  return (
    <>
      {/* Progress bar */}
      <div className="progress-bar" style={{ width: `${scrollProgress}%` }}></div>

      <article className="pt-20">
        {/* Hero section */}
        <div className="relative h-[40vh] md:h-[60vh]">
          <Image
            src={article.coverImage || "/placeholder.svg"}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-deep-indigo/60"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="container">
              <div className="flex flex-wrap gap-2 mb-4">
                {article.tags.map((tag) => (
                  <Badge key={tag} className="bg-teal text-deep-indigo">
                    {tag}
                  </Badge>
                ))}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-off-white mb-4">{article.title}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="relative h-10 w-10 rounded-full overflow-hidden">
                    <Image
                      src={article.author.avatar || "/placeholder.svg"}
                      alt={article.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-off-white font-medium">{article.author.name}</div>
                    <div className="text-off-white/70 text-sm">
                      {formatDate(article.date)} · {readingTime} min read
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <Button variant="ghost" size="icon" className="text-off-white">
                    <Share2 className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-off-white flex items-center gap-1"
                    onClick={() => setClaps(claps + 1)}
                  >
                    <ThumbsUp className="h-5 w-5" />
                    <span>{claps}</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Article content */}
        <div className="container py-12">
          <div className="max-w-3xl mx-auto">
            <div
              className="prose prose-lg prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content }}
            ></div>

            {/* Author bio */}
            <div className="mt-12 p-6 bg-electric-violet/10 rounded-lg flex flex-col md:flex-row gap-6 items-center">
              <div className="relative h-24 w-24 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={article.author.avatar || "/placeholder.svg"}
                  alt={article.author.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-off-white mb-2">About {article.author.name}</h3>
                <p className="text-off-white/80">{article.author.bio}</p>
              </div>
            </div>

            {/* Next/Prev articles */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {article.prevArticle && (
                <Link href={`/articles/${article.prevArticle.slug}`} className="group">
                  <div className="p-6 bg-deep-indigo/50 rounded-lg hover:bg-electric-violet/20 transition-colors">
                    <div className="text-sm text-off-white/60 mb-2">Previous Article</div>
                    <h3 className="text-lg font-bold text-off-white group-hover:text-electric-violet transition-colors">
                      {article.prevArticle.title}
                    </h3>
                  </div>
                </Link>
              )}
              {article.nextArticle && (
                <Link href={`/articles/${article.nextArticle.slug}`} className="group">
                  <div className="p-6 bg-deep-indigo/50 rounded-lg hover:bg-electric-violet/20 transition-colors">
                    <div className="text-sm text-off-white/60 mb-2">Next Article</div>
                    <h3 className="text-lg font-bold text-off-white group-hover:text-electric-violet transition-colors">
                      {article.nextArticle.title}
                    </h3>
                  </div>
                </Link>
              )}
            </div>

            {/* Comments section */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-off-white mb-6 flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Comments
              </h3>
              <div className="p-6 bg-deep-indigo/30 rounded-lg text-center">
                <p className="text-off-white/80 mb-4">Join the conversation and share your thoughts!</p>
                <Button>Load Comments</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating CTA */}
        {showCTA && (
          <div className="fixed bottom-6 right-6 z-40 max-w-sm w-full transform transition-transform duration-300 ease-in-out">
            <div className="bg-electric-violet rounded-lg shadow-lg p-6">
              <button
                className="absolute top-2 right-2 text-off-white/80 hover:text-off-white"
                onClick={() => setShowCTA(false)}
              >
                ✕
              </button>
              <h3 className="text-lg font-bold text-off-white mb-2">Get the FIRE Toolkit (Free PDF)</h3>
              <p className="text-off-white/80 text-sm mb-4">
                Download our comprehensive FIRE toolkit with calculators, checklists, and resources to accelerate your
                journey.
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="bg-deep-indigo/50 border-electric-violet/30 text-off-white"
                />
                <Button variant="secondary">Get It</Button>
              </div>
            </div>
          </div>
        )}
      </article>

      <NewsletterSection />
    </>
  )
}
