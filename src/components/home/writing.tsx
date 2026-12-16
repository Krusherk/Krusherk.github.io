import { articles } from '@/content/writing'
import { ArticleCard } from '@/components/article-card'
import { Reveal } from '@/components/reveal'

/**
 * Below Projects in the right column: sticky pill bar matching Projects,
 * then a single-column stack of X article preview cards.
 */
export function Writing() {
  if (articles.length === 0) return null

  return (
    <section aria-labelledby="writing-heading" className="mt-20">
      <div className="pill-bar sticky top-4 z-30 -mx-2 px-2 py-2 backdrop-blur-md sm:top-6">
        <h2 id="writing-heading" className="inline-flex">
          <span className="rounded-full bg-fg px-3.5 py-1.5 text-sm leading-5 font-medium text-page">
            Writing
          </span>
        </h2>
      </div>

      <div className="mt-6 space-y-12">
        {articles.map((article) => (
          <Reveal key={article.slug}>
            <ArticleCard article={article} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
