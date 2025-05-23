import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { formatDate } from "@/lib/utils"
import { Play, Download } from "lucide-react"

// Mock podcast episodes for demonstration
const episodes = [
  {
    id: 1,
    title: "How I Reached Financial Independence at 35",
    number: 42,
    description:
      "In this episode, we interview Sarah Johnson who achieved financial independence at age 35 through strategic investing and multiple income streams.",
    audioUrl: "#",
    duration: "48:22",
    date: "2023-05-20",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    id: 2,
    title: "Real Estate Investing: From First Property to Financial Freedom",
    number: 41,
    description:
      "Learn how to build a real estate portfolio that generates passive income and builds long-term wealth with our guest, real estate investor Michael Chen.",
    audioUrl: "#",
    duration: "52:15",
    date: "2023-05-13",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    id: 3,
    title: "The Psychology of Money: Mindset Shifts for Financial Success",
    number: 40,
    description:
      "Explore the psychological aspects of money management and how changing your mindset can lead to better financial decisions with psychologist Dr. Emily Roberts.",
    audioUrl: "#",
    duration: "45:37",
    date: "2023-05-06",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    id: 4,
    title: "Side Hustles That Scale: From Extra Income to Full-Time Business",
    number: 39,
    description:
      "Discover how to turn your side hustle into a scalable business that can replace your 9-to-5 income with entrepreneur and side hustle expert Jake Williams.",
    audioUrl: "#",
    duration: "50:18",
    date: "2023-04-29",
    image: "/placeholder.svg?height=300&width=300",
  },
  {
    id: 5,
    title: "Tax Strategies for the FIRE Journey: Legally Minimize Your Tax Burden",
    number: 38,
    description:
      "Tax expert Lisa Thompson shares legal strategies to reduce your tax burden and keep more of your money on your path to financial independence.",
    audioUrl: "#",
    duration: "55:42",
    date: "2023-04-22",
    image: "/placeholder.svg?height=300&width=300",
  },
]

export default function PodcastPage() {
  return (
    <div className="pt-20">
      <div className="bg-electric-violet/20 py-16">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="relative h-64 w-64 rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=300&width=300"
                alt="Rise N FI Podcast"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-off-white mb-4">The Rise N FI Podcast</h1>
              <p className="text-xl text-off-white/80 max-w-2xl mb-6">
                Weekly conversations about financial independence, investing, side hustles, and lifestyle design to help
                you break free from the 9-to-5.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="https://apple.com/podcasts" target="_blank" rel="noopener noreferrer">
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 1.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zm3.69 4.903c.386.41.572.922.572 1.535 0 .61-.186 1.13-.56 1.56-.373.43-.83.652-1.37.67-.294.012-.578-.112-.85-.37-.273-.26-.416-.57-.43-.93.015-.35.157-.65.427-.9.27-.25.55-.37.84-.36.26.01.52.1.77.27.25.17.42.39.51.66.09.27.05.54-.12.8-.17.26-.42.4-.75.43-.16.01-.31-.02-.45-.1-.14-.08-.24-.2-.3-.35.08-.02.15-.06.22-.11.07-.05.12-.12.15-.2.03-.08.04-.17.02-.26-.02-.09-.06-.16-.13-.22-.07-.06-.15-.09-.25-.09-.13 0-.24.05-.33.16-.09.11-.13.24-.13.39 0 .14.04.27.13.38.09.11.2.17.34.17.09 0 .17-.02.25-.05.08-.03.15-.09.21-.16l.56.31c-.13.24-.32.43-.56.57-.24.14-.5.21-.78.21-.37 0-.69-.13-.95-.38-.26-.25-.39-.57-.39-.94 0-.36.13-.67.39-.93.26-.26.57-.39.94-.39.31 0 .59.1.85.3zm-7.38 7.1c-.35-.35-.53-.77-.53-1.26 0-.51.18-.94.53-1.3.35-.35.78-.53 1.29-.53.49 0 .91.18 1.26.53.35.36.53.79.53 1.3 0 .49-.18.91-.53 1.26-.35.35-.77.53-1.26.53-.51 0-.94-.18-1.29-.53zm9.43-4.92l2.9 8.72h-1.67l-.61-1.95h-3.13l-.61 1.95h-1.67l2.9-8.72h1.89zm-.64 5.51l-1.12-3.39-1.12 3.39h2.24z" />
                    </svg>
                    Apple Podcasts
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="https://spotify.com" target="_blank" rel="noopener noreferrer">
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.62.62 0 01-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.622.622 0 01-.277-1.215c3.809-.87 7.076-.496 9.712 1.115a.623.623 0 01.207.857zm1.223-2.722a.78.78 0 01-1.072.257c-2.687-1.652-6.785-2.13-9.965-1.166a.779.779 0 01-.968-.519.78.78 0 01.52-.968c3.632-1.102 8.147-.568 11.234 1.325a.78.78 0 01.251 1.071zm.105-2.835c-3.223-1.914-8.54-2.09-11.618-1.156a.935.935 0 11-.542-1.79c3.532-1.072 9.404-.865 13.115 1.338a.936.936 0 11-.955 1.608z" />
                    </svg>
                    Spotify
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="#" target="_blank" rel="noopener noreferrer">
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 1.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zm-1.5 3h3v9h-3v-9zm0-3h3v2h-3V3.5z" />
                    </svg>
                    RSS Feed
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <h2 className="text-2xl font-bold text-off-white mb-8">All Episodes</h2>

        <div className="space-y-8">
          {episodes.map((episode) => (
            <div key={episode.id} className="bg-deep-indigo/30 rounded-lg overflow-hidden">
              <div className="grid md:grid-cols-[200px_1fr] gap-6">
                <div className="relative h-[200px] w-full md:w-[200px]">
                  <Image src={episode.image || "/placeholder.svg"} alt={episode.title} fill className="object-cover" />
                </div>
                <div className="p-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-electric-violet text-off-white text-sm font-medium px-2 py-1 rounded">
                        Episode {episode.number}
                      </span>
                      <span className="text-off-white/60 text-sm">{formatDate(episode.date)}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-off-white">{episode.title}</h3>
                    <p className="text-off-white/80">{episode.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 mt-4">
                    <Button className="flex items-center gap-2">
                      <Play className="h-4 w-4" />
                      Play ({episode.duration})
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
