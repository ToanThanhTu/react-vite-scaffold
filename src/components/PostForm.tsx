import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  CreatePostFormSchema,
  type CreatePostFormSchemaType,
} from '@/modules/posts/factories'
import { createPost } from '@/modules/posts/services'
import { cn } from '@/lib/utils'

export function PostForm() {
  const [submitted, setSubmitted] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreatePostFormSchemaType>({
    resolver: zodResolver(CreatePostFormSchema),
    defaultValues: { userId: 1, title: '', body: '' },
  })

  const onSubmit = async (data: CreatePostFormSchemaType) => {
    const post = await createPost(data)
    setSubmitted(`Created post #${String(post.id)}: ${post.title}`)
    reset()
  }

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(onSubmit)(e)
      }}
      className="space-y-4"
      noValidate
    >
      <Field label="User ID" error={errors.userId?.message}>
        <input
          type="number"
          {...register('userId', { valueAsNumber: true })}
          className={inputClass}
          aria-invalid={!!errors.userId}
        />
      </Field>

      <Field label="Title" error={errors.title?.message}>
        <input type="text" {...register('title')} className={inputClass} aria-invalid={!!errors.title} />
      </Field>

      <Field label="Body" error={errors.body?.message}>
        <textarea rows={4} {...register('body')} className={inputClass} aria-invalid={!!errors.body} />
      </Field>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          'rounded-md bg-neutral-900 px-4 py-2 text-white',
          'hover:bg-neutral-700 disabled:opacity-50',
        )}
      >
        {isSubmitting ? 'Creating…' : 'Create post'}
      </button>

      {submitted && (
        <p className="rounded-md border border-green-300 bg-green-50 p-3 text-sm text-green-800">
          {submitted}
        </p>
      )}
    </form>
  )
}

const inputClass =
  'w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-neutral-900 focus:outline-none'

interface FieldProps {
  label: string
  error?: string
  children: React.ReactNode
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  )
}
