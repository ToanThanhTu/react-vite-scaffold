/**
 * Centralised env var access. Never read `import.meta.env` directly outside this file.
 */

const POSTS_API_URL =
  (import.meta.env.VITE_POSTS_API_URL as string | undefined) ??
  'https://jsonplaceholder.typicode.com'

export function getPostsApiUrl(): string {
  return POSTS_API_URL
}
