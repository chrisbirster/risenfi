import Link from "next/link"
import Image from "next/image"
import { formatDate, calculateReadingTime } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface ArticleCardProps {
  article: {
    slug: string
    title: string
    excerpt: string
    coverImage: string
    date: string
    tags: string[]
    content: string
  }
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const readingTime = calculateReadingTime(article.content)

  return (
    <Link href={`/articles/${article.slug}`} className="group">
      <article className="bg-off-white rounded-lg overflow-hidden shadow-md transition-transform duration-300 group-hover:translate-y-[-5px]">
        <div className="relative h-48 w-full">
          <Image src={article.coverImage || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
        </div>
        <div className="p-5 space-y-3">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="bg-teal/10 text-teal border-teal/20">
                {tag}
              </Badge>
            ))}
          </div>
          <h3 className="text-xl font-bold text-deep-indigo group-hover:text-electric-violet transition-colors">
            {article.title}
          </h3>
          <p className="text-deep-indigo/80 line-clamp-2">{article.excerpt}</p>
          <div className="flex justify-between items-center text-sm text-deep-indigo/60">
            <span>{formatDate(article.date)}</span>
            <span>{readingTime} min read</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
