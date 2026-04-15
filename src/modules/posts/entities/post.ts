import type { PostModel } from '../models'

/**
 * Domain entity (camelCase, frontend convention).
 *
 * Created from a PostModel via `PostEntity.fromJson(model)`. Components
 * consume entities, not models — this is where snake_case → camelCase
 * transformation lives, alongside any domain-level logic.
 */
export interface PostEntity {
  id: number
  userId: number
  title: string
  body: string
}

export const PostEntity = {
  fromJson(json: PostModel): PostEntity {
    return {
      id: json.id,
      userId: json.user_id,
      title: json.title,
      body: json.body,
    }
  },
}
