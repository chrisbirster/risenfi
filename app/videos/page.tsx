"use client"

import { useState } from "react"
import Image from "next/image"
import { Play, Clock } from "lucide-react"
import { formatDate } from "@/lib/utils"

// Mock video data for demonstration
const videos = [
  {
    id: 1,
    title: "The 4% Rule Explained: How Much Do You Need to Retire?",
    description:
      "A deep dive into the famous 4% rule for retirement withdrawals and how to calculate your FIRE number.",
    thumbnailUrl: "/placeholder.svg?height=400&width=700",
    youtubeId: "dQw4w9WgXcQ",
    duration: "15:42",
    date: "2023-05-18",
  },
  {
    id: 2,
    title: "How to Start Investing with Just $100",
    description:
      "Learn how to begin your investing journey with as little as $100 and build a diversified portfolio over time.",
    thumbnailUrl: "/placeholder.svg?height=400&width=700",
    youtubeId: "dQw4w9WgXcQ",
    duration: "12:18",
    date: "2023-05-11",
  },
  {
    id: 3,
    title: "5 Side Hustles You Can Start This Weekend",
    description: "Discover five side hustles that require minimal startup costs and can be launched in just a weekend.",
    thumbnailUrl: "/placeholder.svg?height=400&width=700",
    youtubeId: "dQw4w9WgXcQ",
    duration: "18:35",
    date: "2023-05-04",
  },
  {
    id: 4,
    title: "House Hacking 101: Live for Free and Build Wealth",
    description:
      "Learn how to use house hacking to eliminate your housing expenses and build wealth through real estate.",
    thumbnailUrl: "/placeholder.svg?height=400&width=700",
    youtubeId: "dQw4w9WgXcQ",
    duration: "22:47",
    date: "2023-04-27",
  },
  {
    id: 5,
    title: "How to Create a FIRE Budget That Actually Works",
    description: "A step-by-step guide to creating a budget that helps you save aggressively without feeling deprived.",
    thumbnailUrl: "/placeholder.svg?height=400&width=700",
    youtubeId: "dQw4w9WgXcQ",
    duration: "16:23",
    date: "2023-04-20",
  },
  {
    id: 6,
    title: "Index Funds vs. Individual Stocks: Which is Better for FIRE?",
    description:
      "Compare the pros and cons of index fund investing versus picking individual stocks on your path to financial independence.",
    thumbnailUrl: "/placeholder.svg?height=400&width=700",
    youtubeId: "dQw4w9WgXcQ",
    duration: "19:56",
    date: "2023-04-13",
  },
]

export default function VideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<(typeof videos)[0] | null>(null)

  return (
    <div className="pt-20">
      <div className="bg-electric-violet/20 py-16">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-off-white mb-6">Videos</h1>
          <p className="text-xl text-off-white/80 max-w-2xl">
            Watch our latest videos on financial independence, investing, side hustles, and more to accelerate your FIRE
            journey.
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="bg-deep-indigo/30 rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative h-48">
                <Image src={video.thumbnailUrl || "/placeholder.svg"} alt={video.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-deep-indigo/30 flex items-center justify-center group-hover:bg-deep-indigo/50 transition-colors">
                  <div className="bg-electric-violet text-off-white rounded-full h-12 w-12 flex items-center justify-center">
                    <Play className="h-6 w-6" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 bg-deep-indigo/80 text-off-white text-sm px-2 py-1 rounded flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {video.duration}
                </div>
              </div>
              <div className="p-4">
                <div className="text-off-white/60 text-sm mb-2">{formatDate(video.date)}</div>
                <h3 className="text-lg font-bold text-off-white mb-2 group-hover:text-electric-violet transition-colors">
                  {video.title}
                </h3>
                <p className="text-off-white/80 text-sm line-clamp-2">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-deep-indigo/80 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl bg-off-white rounded-lg overflow-hidden">
            <button
              className="absolute top-4 right-4 bg-deep-indigo text-off-white rounded-full h-8 w-8 flex items-center justify-center z-10"
              onClick={() => setSelectedVideo(null)}
            >
              ✕
            </button>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0"
              ></iframe>
            </div>
            <div className="p-6 bg-deep-indigo text-off-white">
              <h3 className="text-xl font-bold mb-2">{selectedVideo.title}</h3>
              <p className="text-off-white/80">{selectedVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
