import { PostList } from './components/PostList'
import { PostForm } from './components/PostForm'

function App() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 space-y-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">React Vite Scaffold</h1>
        <p className="text-muted-foreground text-neutral-600">
          Domain-driven SPA with React 19, Vite 8, Tailwind 4, TanStack Query, and RHF + Zod.
        </p>
      </header>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Posts (from JSONPlaceholder)</h2>
        <PostList />
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Create a post (demo form)</h2>
        <PostForm />
      </section>
    </main>
  )
}

export default App
