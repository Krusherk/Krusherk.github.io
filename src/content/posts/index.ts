import type { Post } from './types'

// Jake will add blog posts later. Empty = the Blog section stays
// hidden on the home page. Add a post file here to bring it back.
export const posts: Post[] = []

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}
