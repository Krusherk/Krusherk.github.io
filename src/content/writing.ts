export type Article = {
  slug: string
  title: string
  /** Opening lines of the article, shown as the preview excerpt. */
  excerpt: string
  /** ISO date (yyyy-mm-dd) the article was published on X. */
  date: string
  url: string
  /** Cover image in public/writing/, or null for a clean text card. */
  image: string | null
}

// Jake's articles on X (@0xqowiyy), newest first.
// To add one: prepend an entry here and drop its cover in public/writing/.
export const articles: Article[] = [
  {
    slug: 'curiosity-a-tool-for-growth',
    title: 'curiosity: a tool for growth',
    excerpt:
      'humans have one life, and cats have nine. curiosity kills the cat. that’s fine because it has nine lives; we have just one, and we treasure it.',
    date: '2026-07-19',
    url: 'https://x.com/0xqowiyy/status/2078825587062325447',
    image: '/writing/curiosity.webp',
  },
  {
    slug: 'on-looking-out-for-yourself',
    title: 'on looking out for yourself',
    excerpt:
      'please look out for yourself. you need to learn to look out for yourself.',
    date: '2026-07-02',
    url: 'https://x.com/0xqowiyy/status/2072632554872533187',
    image: '/writing/on-looking-out-for-yourself.webp',
  },
  {
    slug: 'how-to-get-started-with-vibe-coding',
    title: 'How To Get Started With Vibe Coding',
    excerpt:
      "If vibe coding feels complicated, start here. In just a few minutes, you'll be ready to deploy your first successful vibe coded project.",
    date: '2026-03-30',
    url: 'https://x.com/0xqowiyy/status/2038647277850382761',
    image: '/writing/vibe-coding.webp',
  },
]
