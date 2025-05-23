import Link from "next/link"

interface TopicPillsProps {
  topics: string[]
}

export default function TopicPills({ topics }: TopicPillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {topics.map((topic) => (
        <Link
          key={topic}
          href={`/articles?topic=${encodeURIComponent(topic)}`}
          className="inline-flex items-center rounded-full bg-electric-violet/10 px-3 py-1 text-sm font-medium text-electric-violet hover:bg-electric-violet/20 transition-colors"
        >
          {topic}
        </Link>
      ))}
    </div>
  )
}
