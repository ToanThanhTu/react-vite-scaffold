import { createAxiosInstance } from '@/lib/axios'
import { getPostsApiUrl } from '@/lib/env'
import { PostEntity } from './entities/post'
import type { PostModel, CreatePostModel } from './models'
import type { CreatePostFormSchemaType } from './factories'

const http = createAxiosInstance(getPostsApiUrl())

/**
 * Fetch all posts from the backend.
 *
 * Returns `PostEntity[]` — the service is responsible for the
 * Model → Entity transformation via `PostEntity.fromJson`.
 */
export async function listPosts(): Promise<PostEntity[]> {
  const response = await http.get<PostModel[]>('/posts')
  return response.data.map((model) => PostEntity.fromJson(model))
}

/**
 * Fetch a single post by ID.
 */
export async function getPost(id: number): Promise<PostEntity> {
  const response = await http.get<PostModel>(`/posts/${String(id)}`)
  return PostEntity.fromJson(response.data)
}

/**
 * Create a new post. Transforms the frontend form shape to the backend
 * snake_case shape before sending.
 */
export async function createPost(input: CreatePostFormSchemaType): Promise<PostEntity> {
  const payload: CreatePostModel = {
    user_id: input.userId,
    title: input.title,
    body: input.body,
  }
  const response = await http.post<PostModel>('/posts', payload)
  return PostEntity.fromJson(response.data)
}
