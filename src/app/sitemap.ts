import type { MetadataRoute } from 'next'
import { site } from '@/content/site'
import { posts } from '@/content/posts'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const newestPost = posts.length
    ? new Date(Math.max(...posts.map((post) => new Date(post.date).getTime())))
    : new Date()

  return [
    {
      url: site.url,
      lastModified: newestPost,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ]
}
