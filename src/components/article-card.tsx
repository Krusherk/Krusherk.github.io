import Image from 'next/image'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import type { Article } from '@/content/writing'
import { formatDate } from '@/lib/format-date'

/**
 * X article preview: cover image, title, opening lines and date.
 * Whole card links to the article on X; hover turns the title accent
 * and shows the same circular arrow as the project cards.
 */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="article-card group block"
      aria-label={`${article.title} — article on X (opens in a new tab)`}
    >
      {article.image && (
        <div className="article-cover-wrap relative overflow-hidden rounded-3xl ring-1 ring-line">
          <span
            aria-hidden
            className="project-arrow absolute top-4 right-4 z-10 grid size-9 place-items-center rounded-full bg-white text-zinc-900 shadow-md ring-1 ring-black/5"
          >
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={16} aria-hidden />
          </span>
          <Image
            src={article.image}
            alt=""
            width={1200}
            height={480}
            sizes="(min-width: 1024px) 672px, calc(100vw - 40px)"
            loading="lazy"
            className="article-cover aspect-[5/2] w-full object-cover"
          />
        </div>
      )}
      <div className="mt-4 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="project-name min-w-0 text-[17px] leading-6 font-medium text-pretty text-fg">
          {article.title}
        </h3>
        <time
          dateTime={article.date}
          className="shrink-0 text-sm whitespace-nowrap text-muted tabular-nums"
        >
          {formatDate(article.date)}
        </time>
      </div>
      <p className="mt-0.5 line-clamp-2 text-base leading-6 text-pretty text-muted">
        {article.excerpt}
      </p>
    </a>
  )
}
