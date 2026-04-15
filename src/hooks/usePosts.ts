import { useQuery } from '@tanstack/react-query'
import { listPosts } from '@/modules/posts/services'
import type { PostEntity } from '@/modules/posts/entities'

/**
 * TanStack Query hook wrapping `listPosts()`.
 *
 * Query key convention: `['<DOMAIN>/<FEATURE>/<ACTION>', payload?]`
 * Matches the namespacing from the pipc reference so keys are unique
 * across domains and easy to invalidate in bulk.
 */
export function usePosts() {
  return useQuery<PostEntity[], Error>({
    queryKey: ['POSTS/LIST'],
    queryFn: listPosts,
  })
}
