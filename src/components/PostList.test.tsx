import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PostList } from './PostList'
import * as postsServices from '@/modules/posts/services'

vi.mock('@/modules/posts/services', () => ({
  listPosts: vi.fn(),
  getPost: vi.fn(),
  createPost: vi.fn(),
}))

function renderWithClient(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>)
}

describe('<PostList />', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders fetched posts with user info', async () => {
    vi.mocked(postsServices.listPosts).mockResolvedValue([
      { id: 1, userId: 1, title: 'Hello world', body: 'Body text here' },
      { id: 2, userId: 2, title: 'Second post', body: 'Another body' },
    ])

    renderWithClient(<PostList />)

    await waitFor(() => {
      expect(screen.getByText('Hello world')).toBeInTheDocument()
    })
    expect(screen.getByText('Body text here')).toBeInTheDocument()
    expect(screen.getByText('User 1')).toBeInTheDocument()
    expect(screen.getByText('Second post')).toBeInTheDocument()
  })

  it('renders error state when the service throws', async () => {
    vi.mocked(postsServices.listPosts).mockRejectedValue(new Error('network down'))

    renderWithClient(<PostList />)

    await waitFor(() => {
      expect(screen.getByText('Failed to load posts')).toBeInTheDocument()
    })
    expect(screen.getByText('network down')).toBeInTheDocument()
  })

  it('renders empty state when no posts', async () => {
    vi.mocked(postsServices.listPosts).mockResolvedValue([])

    renderWithClient(<PostList />)

    await waitFor(() => {
      expect(screen.getByText('No posts yet.')).toBeInTheDocument()
    })
  })
})
