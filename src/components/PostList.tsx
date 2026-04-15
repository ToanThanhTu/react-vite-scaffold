import { usePosts } from '@/hooks/usePosts'
import { cn } from '@/lib/utils'

export function PostList() {
  const { data, isLoading, isError, error } = usePosts()

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse rounded-md bg-neutral-200" />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <div className="rounded-md border border-red-300 bg-red-50 p-4 text-red-800">
        <p className="font-semibold">Failed to load posts</p>
        <p className="text-sm">{error.message}</p>
      </div>
    )
  }

  if (!data || data.length === 0) {
    return <p className="text-neutral-600">No posts yet.</p>
  }

  return (
    <ul className="space-y-3">
      {data.slice(0, 5).map((post) => (
        <li
          key={post.id}
          className={cn(
            'rounded-md border border-neutral-200 bg-white p-4',
            'transition-shadow hover:shadow-sm',
          )}
        >
          <h3 className="font-semibold">{post.title}</h3>
          <p className="mt-1 text-sm text-neutral-600">{post.body}</p>
          <p className="mt-2 text-xs text-neutral-500">User {post.userId}</p>
        </li>
      ))}
    </ul>
  )
}
