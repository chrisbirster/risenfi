import HeroSection from "@/components/hero-section"
import ArticleCard from "@/components/article-card"
import TopicPills from "@/components/topic-pills"
import NewsletterSection from "@/components/newsletter-section"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import PodcastPlayer from "@/components/podcast-player"
import VideoPreview from "@/components/video-preview"

// Mock data for demonstration
const latestArticles = [
  {
    slug: "getting-started-with-fire",
    title: "Getting Started with FIRE: Your First Steps to Financial Independence",
    excerpt:
      "Learn the fundamental principles of the FIRE movement and how to begin your journey to financial independence.",
    coverImage: "/placeholder.svg?height=400&width=600",
    date: "2023-05-15",
    tags: ["Basics", "Budgeting"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.",
  },
  {
    slug: "passive-income-strategies",
    title: "5 Passive Income Strategies That Actually Work in 2023",
    excerpt: "Discover proven passive income strategies that can help you build wealth while you sleep.",
    coverImage: "/placeholder.svg?height=400&width=600",
    date: "2023-05-10",
    tags: ["Passive Income", "Investing"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.",
  },
  {
    slug: "real-estate-investing-beginners",
    title: "Real Estate Investing for Beginners: Building Wealth Through Property",
    excerpt: "A comprehensive guide to getting started with real estate investing as a path to financial independence.",
    coverImage: "/placeholder.svg?height=400&width=600",
    date: "2023-05-05",
    tags: ["Real Estate", "Investing"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.",
  },
]

const popularTopics = [
  "Budgeting",
  "Real Estate",
  "Side Hustles",
  "Investing",
  "Tax Optimization",
  "Early Retirement",
  "Passive Income",
]

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="py-16">
        <div className="container">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-off-white">Latest Articles</h2>
            <Button variant="outline" asChild>
              <Link href="/articles">View All</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-deep-indigo/80">
        <div className="container">
          <h2 className="text-3xl font-bold text-off-white mb-8">Latest Podcast Episode</h2>
          <PodcastPlayer
            episode={{
              title: "How I Reached Financial Independence at 35",
              number: 42,
              description:
                "In this episode, we interview Sarah Johnson who achieved financial independence at age 35 through strategic investing and multiple income streams.",
              audioUrl: "#",
              duration: "48:22",
              date: "2023-05-20",
              image: "/placeholder.svg?height=300&width=300",
            }}
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-off-white mb-8">Latest Video</h2>
          <VideoPreview
            video={{
              title: "The 4% Rule Explained: How Much Do You Need to Retire?",
              description:
                "A deep dive into the famous 4% rule for retirement withdrawals and how to calculate your FIRE number.",
              thumbnailUrl: "/placeholder.svg?height=400&width=700",
              youtubeId: "dQw4w9WgXcQ",
              duration: "15:42",
              date: "2023-05-18",
            }}
          />
        </div>
      </section>

      <section className="py-16 bg-deep-indigo/80">
        <div className="container">
          <h2 className="text-3xl font-bold text-off-white mb-6">Popular Topics</h2>
          <TopicPills topics={popularTopics} />
        </div>
      </section>

      <NewsletterSection />
    </>
  )
}
