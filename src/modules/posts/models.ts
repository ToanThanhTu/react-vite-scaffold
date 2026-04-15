/**
 * API contracts (snake_case matching backend response shapes).
 *
 * These are the raw shapes returned by the backend — JSONPlaceholder in this
 * scaffold, a real microservice in production. Models are transformed to
 * entities via `PostEntity.fromJson(model)` before reaching components.
 */

export interface PostModel {
  id: number
  user_id: number
  title: string
  body: string
}

export interface CreatePostModel {
  user_id: number
  title: string
  body: string
}
