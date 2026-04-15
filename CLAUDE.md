# react-vite-scaffold

React 19 + Vite 8 SPA scaffold with domain-driven architecture. Sample `posts` domain calls JSONPlaceholder.

## Stack

- **Runtime**: Node.js 22+ (24 LTS recommended)
- **Language**: TypeScript 6 (strict, bundler module resolution)
- **Framework**: React 19.2
- **Build**: Vite 8 + @vitejs/plugin-react 6 (Oxc-based, no Babel)
- **Styling**: Tailwind CSS 4 (Vite plugin, CSS-only config)
- **HTTP**: axios 1.7
- **Data fetching**: @tanstack/react-query 5
- **Forms**: react-hook-form 7 + @hookform/resolvers + Zod 4
- **Tests**: Vitest 4 + @testing-library/react 16 + jsdom

## Conventions (global rules apply)

- [typescript.md](~/.claude/rules/typescript.md) — strict typing, no `any`, error handling
- [react-nextjs.md](~/.claude/rules/react-nextjs.md) — hooks discipline, forms, styling
- [security.md](~/.claude/rules/security.md) — XSS, dangerouslySetInnerHTML, secrets
- [testing.md](~/.claude/rules/testing.md) — AAA, mock I/O only, test naming

## Domain-driven architecture

**Organise by domain, not by layer.** Each domain lives under `src/modules/<domain>/` and maps 1:1 to a backend module/microservice.

```
src/modules/<domain>/
├── entities/<entity>.ts     # camelCase domain objects + fromJson(model) transformer
├── enums/index.ts           # TypeScript enums for this domain
├── models.ts                # snake_case API contracts (FooModel)
├── services.ts              # async functions calling axios, return entities
├── factories.ts             # Zod schemas (CreateFooFormSchema) + z.infer types
└── index.ts                 # barrel
```

**Models → Entities pipeline**:
- Backend returns `FooModel` (snake_case).
- Service transforms via `FooEntity.fromJson(model)`.
- Components consume `FooEntity` (camelCase).
- Never expose models to components.

**Query hooks live in `src/hooks/`**, not inside the domain. They import services from the domain and wrap them with TanStack Query:

```tsx
export function usePosts() {
  return useQuery<PostEntity[]>({
    queryKey: ['POSTS/LIST'],
    queryFn: listPosts,
  })
}
```

Query key format: `['<DOMAIN>/<FEATURE>/<ACTION>', payload?]`. Namespaced by domain so `queryClient.invalidateQueries({ queryKey: ['POSTS'] })` invalidates everything in that domain.

## React patterns

- **No Redux, Zustand, or Jotai** — TanStack Query handles server state; `useState` handles UI state.
- `useEffect` is for side effects only, never for data fetching. Use TanStack Query instead.
- Extract reusable stateful logic into custom hooks prefixed with `use`.
- Never call hooks conditionally or inside loops.

## Forms

- React Hook Form + Zod for all forms.
- Schemas live in `factories.ts` per domain (not inline in the component).
- Use `zodResolver(Schema)` in `useForm`.
- `noValidate` on the form element — defer to Zod, not the browser.
- `aria-invalid` on inputs with errors.
- Reset form on success. Don't reset on error.
- Services called directly from form submit handlers (no need for a mutation hook for simple cases; use `useMutation` when you need optimistic updates or invalidation).

## Styling

- Tailwind utility classes as the primary styling approach.
- `cn()` from `@/lib/utils` for conditional class composition.
- Never use inline `style={{}}` for layout or theming — only for truly dynamic values.
- shadcn/ui primitives added via CLI on demand (`npx shadcn add <primitive>`), not pre-installed.

## Imports

- Path alias `@/*` → `src/*`.
- No relative imports beyond one level (`./foo.ts`, `../bar.ts` OK; `../../../baz.ts` not).
- Import types with `import type` (required under `verbatimModuleSyntax`).

## Environment variables

- All env access through `src/lib/env.ts`. Never read `import.meta.env` directly outside this file.
- Vite prefix `VITE_` required for browser-exposed vars.
- Never put secrets in `VITE_*` — they ship to the browser.

## Testing

- Colocate tests: `PostList.test.tsx` beside `PostList.tsx`.
- Query by role, label, or text — not by test-id or class name.
- Test user interactions (click, type, submit), not internal state.
- Mock axios at the module level for unit tests.
- `@testing-library/jest-dom/vitest` imported via `src/test/setup.ts`.

## Useful skills for this project

- `/scaffold-nextjs-form <name>` — the form pattern is shared with Next.js
- `/update-docs` — refresh README, CLAUDE.md, JSDoc after changes
- `/commit-message` — generate a Conventional Commits message for staged changes
- `/scaffold-dockerfile` — regenerate the Dockerfile (nginx SPA serving)
- `/scaffold-ci-cd` — regenerate GitHub Actions workflow

## What not to do

- Don't expose snake_case `Model` types to components — transform to `Entity` in the service.
- Don't put services or factories in `src/lib/api/` — they live inside the domain under `src/modules/<domain>/`.
- Don't call services directly from components — use a hook from `src/hooks/`.
- Don't read `import.meta.env` outside `src/lib/env.ts`.
- Don't hand-write types that mirror Zod schemas — use `z.infer`.
