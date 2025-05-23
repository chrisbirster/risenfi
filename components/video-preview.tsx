"use client"

import { useState } from "react"
import Image from "next/image"
import { Play, Clock } from "lucide-react"
import { formatDate } from "@/lib/utils"

interface VideoPreviewProps {
  video: {
    title: string
    description: string
    thumbnailUrl: string
    youtubeId: string
    duration: string
    date: string
  }
}

export default function VideoPreview({ video }: VideoPreviewProps) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <div className="bg-off-white rounded-lg overflow-hidden shadow-lg">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative h-64 md:h-auto cursor-pointer" onClick={() => setShowModal(true)}>
            <Image src={video.thumbnailUrl || "/placeholder.svg"} alt={video.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-deep-indigo/30 flex items-center justify-center group-hover:bg-deep-indigo/50 transition-colors">
              <div className="bg-electric-violet text-off-white rounded-full h-16 w-16 flex items-center justify-center">
                <Play className="h-8 w-8" />
              </div>
            </div>
            <div className="absolute bottom-3 right-3 bg-deep-indigo/80 text-off-white text-sm px-2 py-1 rounded flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {video.duration}
            </div>
          </div>
          <div className="p-6">
            <div className="text-deep-indigo/60 text-sm mb-2">{formatDate(video.date)}</div>
            <h3 className="text-2xl font-bold text-deep-indigo mb-3">{video.title}</h3>
            <p className="text-deep-indigo/80">{video.description}</p>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-deep-indigo/80 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl bg-off-white rounded-lg overflow-hidden">
            <button
              className="absolute top-4 right-4 bg-deep-indigo text-off-white rounded-full h-8 w-8 flex items-center justify-center z-10"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
