import * as z from 'zod'

/**
 * Zod schemas for the posts domain.
 *
 * Schema-first: use `z.infer<typeof XxxSchema>` to derive TypeScript types.
 * Never hand-write a type that mirrors a schema.
 */

export const CreatePostFormSchema = z.object({
  userId: z.coerce.number().int().positive({ message: 'User ID must be a positive number' }),
  title: z
    .string()
    .min(3, { message: 'Title must be at least 3 characters' })
    .max(200, { message: 'Title must be at most 200 characters' }),
  body: z
    .string()
    .min(10, { message: 'Body must be at least 10 characters' })
    .max(2000, { message: 'Body must be at most 2000 characters' }),
})

export type CreatePostFormSchemaType = z.infer<typeof CreatePostFormSchema>
