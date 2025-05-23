"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { Play, Pause, Download, SkipBack, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatDate } from "@/lib/utils"

interface PodcastPlayerProps {
  episode: {
    title: string
    number: number
    description: string
    audioUrl: string
    duration: string
    date: string
    image: string
  }
}

export default function PodcastPlayer({ episode }: PodcastPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`
  }

  // For demo purposes, we're not actually loading audio
  const duration = 48 * 60 + 22 // 48:22 in seconds

  return (
    <div className="bg-off-white rounded-lg overflow-hidden shadow-lg">
      <div className="grid md:grid-cols-[300px_1fr] gap-6">
        <div className="relative h-[300px] w-full md:w-[300px]">
          <Image src={episode.image || "/placeholder.svg"} alt={episode.title} fill className="object-cover" />
        </div>
        <div className="p-6 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-electric-violet text-off-white text-sm font-medium px-2 py-1 rounded">
                Episode {episode.number}
              </span>
              <span className="text-deep-indigo/60 text-sm">{formatDate(episode.date)}</span>
            </div>
            <h3 className="text-2xl font-bold text-deep-indigo">{episode.title}</h3>
            <p className="text-deep-indigo/80">{episode.description}</p>
          </div>

          <div className="mt-6 space-y-4">
            <div className="w-full bg-deep-indigo/10 rounded-full h-2">
              <div
                className="bg-electric-violet h-2 rounded-full"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>

            <div className="flex justify-between items-center text-sm text-deep-indigo/60">
              <span>{formatTime(currentTime)}</span>
              <span>{episode.duration}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="text-deep-indigo">
                  <SkipBack className="h-5 w-5" />
                </Button>
                <Button
                  onClick={togglePlayPause}
                  className="bg-electric-violet text-off-white rounded-full h-12 w-12 flex items-center justify-center"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                </Button>
                <Button variant="ghost" size="icon" className="text-deep-indigo">
                  <SkipForward className="h-5 w-5" />
                </Button>
              </div>

              <Button variant="ghost" size="icon" className="text-deep-indigo">
                <Download className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="text-deep-indigo border-deep-indigo/20">
                Apple Podcasts
              </Button>
              <Button variant="outline" className="text-deep-indigo border-deep-indigo/20">
                Spotify
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden audio element for functionality */}
      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onEnded={() => setIsPlaying(false)} className="hidden">
        <source src={episode.audioUrl} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  )
}
