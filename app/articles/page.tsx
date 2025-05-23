import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import ArticleCard from "@/components/article-card"
import TopicPills from "@/components/topic-pills"
import { Search } from "lucide-react"

// Mock data for demonstration
const articles = [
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
  {
    slug: "tax-optimization-strategies",
    title: "Tax Optimization Strategies for the FIRE Journey",
    excerpt:
      "Learn how to legally minimize your tax burden and keep more of your hard-earned money on your path to financial independence.",
    coverImage: "/placeholder.svg?height=400&width=600",
    date: "2023-04-28",
    tags: ["Tax Optimization", "Advanced"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.",
  },
  {
    slug: "side-hustle-ideas",
    title: "10 Side Hustle Ideas That Can Add $1,000+ to Your Monthly Income",
    excerpt:
      "Explore these proven side hustle ideas that can significantly boost your income and accelerate your journey to financial independence.",
    coverImage: "/placeholder.svg?height=400&width=600",
    date: "2023-04-20",
    tags: ["Side Hustles", "Income"],
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl. Sed euismod, nisl vel ultricies lacinia, nisl nisl aliquam nisl, eget aliquam nisl nisl sit amet nisl.",
  },
  {
    slug: "fire-calculator-guide",
    title: "How to Use a FIRE Calculator to Plan Your Financial Independence",
    excerpt:
      "A step-by-step guide to using FIRE calculators to determine your financial independence number and timeline.",
    coverImage: "/placeholder.svg?height=400&width=600",
    date: "2023-04-15",
    tags: ["Tools", "Planning"],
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
  "Planning",
  "Tools",
  "Basics",
  "Advanced",
]

export default function ArticlesPage() {
  return (
    <div className="pt-20">
      <div className="bg-electric-violet/20 py-16">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-off-white mb-6">Articles</h1>
          <p className="text-xl text-off-white/80 max-w-2xl mb-8">
            Explore our collection of articles on financial independence, investing, side hustles, and more to
            accelerate your FIRE journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-deep-indigo/40" />
              <Input type="search" placeholder="Search articles..." className="pl-10 bg-off-white text-deep-indigo" />
            </div>
            <Button>Search</Button>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-off-white mb-4">Filter by Topic</h2>
          <TopicPills topics={popularTopics} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Button variant="outline" className="mx-2">
            Previous
          </Button>
          <Button variant="outline" className="mx-2">
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
