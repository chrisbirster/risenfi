import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Mail } from "lucide-react"

export default function AboutPage() {
  // Mock timeline data
  const timeline = [
    {
      year: "2015",
      title: "Started the FIRE Journey",
      description: "Discovered the FIRE movement and began tracking expenses and investing 20% of income.",
    },
    {
      year: "2017",
      title: "First Rental Property",
      description: "Purchased first rental property using house hacking to live for free while building equity.",
    },
    {
      year: "2019",
      title: "Side Hustle Success",
      description: "Scaled digital marketing side hustle to replace 50% of day job income.",
    },
    {
      year: "2021",
      title: "Reached Coast FIRE",
      description:
        "Accumulated enough investments that they will grow to support retirement without additional contributions.",
    },
    {
      year: "2022",
      title: "Launched Rise N FI",
      description:
        "Started Rise N FI to help others achieve financial independence and break free from the 9-to-5 grind.",
    },
  ]

  // Mock tools data
  const tools = [
    { name: "Personal Capital", icon: "💰", url: "#" },
    { name: "YNAB", icon: "📊", url: "#" },
    { name: "Fidelity", icon: "📈", url: "#" },
    { name: "Fundrise", icon: "🏢", url: "#" },
    { name: "Mint", icon: "💵", url: "#" },
    { name: "Quickbooks", icon: "📒", url: "#" },
    { name: "TurboTax", icon: "📝", url: "#" },
    { name: "Teachable", icon: "🎓", url: "#" },
  ]

  return (
    <div className="pt-20">
      <div className="bg-electric-violet/20 py-16">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="relative h-64 w-64 rounded-full overflow-hidden border-4 border-electric-violet">
              <Image src="/placeholder.svg?height=300&width=300" alt="Alex Morgan" fill className="object-cover" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-off-white mb-4">About Rise N FI</h1>
              <p className="text-xl text-off-white/80 max-w-2xl mb-6">
                Hi, I'm Alex Morgan. I achieved financial independence at 38 and created Rise N FI to help others break
                free from the 9-to-5 grind through multiple income streams.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="/newsletter">Join the Community</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="#contact">Work With Me</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-off-white mb-6">My Story</h2>
          <div className="prose prose-lg prose-invert max-w-none mb-12">
            <p>
              Like many people, I spent years trapped in the cycle of working to pay bills, saving a little, and
              wondering if I'd ever be able to retire comfortably. I had a good job in tech marketing, but I felt like I
              was trading my life for a paycheck with no end in sight.
            </p>
            <p>
              In 2015, I discovered the FIRE (Financial Independence, Retire Early) movement through a random blog post.
              The idea that I could potentially break free from the traditional work-until-65 path by optimizing my
              finances and building multiple income streams was revolutionary to me.
            </p>
            <p>
              I dove headfirst into learning everything I could about personal finance, investing, real estate, and
              building side hustles. I made plenty of mistakes along the way, but each one taught me valuable lessons
              that helped refine my approach.
            </p>
            <p>
              By implementing what I learned—increasing my savings rate to 50%, house hacking to eliminate housing
              costs, building a rental property portfolio, and creating online income streams—I was able to reach
              financial independence at age 38, much earlier than I ever thought possible.
            </p>
            <p>
              Now, through Rise N FI, I'm passionate about sharing the strategies, tools, and mindset shifts that helped
              me achieve financial freedom. My goal is to make the path to FIRE more accessible and help others design a
              life on their own terms.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-off-white mb-6">My FIRE Journey</h2>
          <div className="relative border-l-2 border-electric-violet/50 pl-8 mb-12">
            {timeline.map((event, index) => (
              <div key={index} className="mb-8 relative">
                <div className="absolute -left-10 w-6 h-6 bg-electric-violet rounded-full border-4 border-deep-indigo flex items-center justify-center">
                  <div className="w-2 h-2 bg-off-white rounded-full"></div>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant="outline"
                    className="bg-electric-violet/10 text-electric-violet border-electric-violet/20"
                  >
                    {event.year}
                  </Badge>
                  <h3 className="text-xl font-bold text-off-white">{event.title}</h3>
                </div>
                <p className="text-off-white/80">{event.description}</p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-bold text-off-white mb-6">Tools I Use</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-12">
            {tools.map((tool, index) => (
              <Link
                key={index}
                href={tool.url}
                className="bg-deep-indigo/30 rounded-lg p-4 flex flex-col items-center text-center hover:bg-electric-violet/20 transition-colors"
              >
                <div className="text-3xl mb-2">{tool.icon}</div>
                <div className="text-off-white font-medium">{tool.name}</div>
              </Link>
            ))}
          </div>

          <h2 id="contact" className="text-3xl font-bold text-off-white mb-6">
            Work With Me
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="bg-deep-indigo/30 rounded-lg p-6">
              <div className="text-3xl mb-4">🎤</div>
              <h3 className="text-xl font-bold text-off-white mb-2">Speaking</h3>
              <p className="text-off-white/80 mb-4">
                I'm available for speaking engagements on topics related to financial independence, investing, and
                building multiple income streams.
              </p>
              <Button asChild>
                <Link href="mailto:contact@risenfi.com">
                  <Mail className="h-4 w-4 mr-2" />
                  Book Me
                </Link>
              </Button>
            </div>
            <div className="bg-deep-indigo/30 rounded-lg p-6">
              <div className="text-3xl mb-4">💼</div>
              <h3 className="text-xl font-bold text-off-white mb-2">Consulting</h3>
              <p className="text-off-white/80 mb-4">
                I offer one-on-one consulting to help you create a personalized roadmap to financial independence based
                on your unique situation.
              </p>
              <Button asChild>
                <Link href="/consulting">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule a Call
                </Link>
              </Button>
            </div>
          </div>

          <div className="bg-electric-violet/10 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-off-white mb-4">Let's Connect</h3>
            <p className="text-off-white/80 mb-6">Have questions or want to collaborate? I'd love to hear from you!</p>
            <Button size="lg" asChild>
              <Link href="mailto:contact@risenfi.com">
                <Mail className="h-5 w-5 mr-2" />
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
