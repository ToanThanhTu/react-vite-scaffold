import { useQuery } from '@tanstack/react-query'
import { getPost } from '@/modules/posts/services'
import type { PostEntity } from '@/modules/posts/entities'

export function usePost(id: number | null) {
  return useQuery<PostEntity, Error>({
    queryKey: ['POSTS/GET', { id }],
    queryFn: () => {
      if (id === null) throw new Error('id is required')
      return getPost(id)
    },
    enabled: id !== null,
  })
}
