# react-vite-scaffold

React 19 + Vite 8 SPA scaffold with **domain-driven architecture**. Features Tailwind CSS 4, TanStack Query, React Hook Form + Zod, and a sample `posts` domain calling JSONPlaceholder.

## Stack

| Layer          | Choice                                      |
| -------------- | ------------------------------------------- |
| Runtime        | Node.js 22+ (24 LTS recommended)            |
| Language       | TypeScript 6 (strict, bundler resolution)   |
| Framework      | React 19.2                                  |
| Build          | Vite 8 + @vitejs/plugin-react 6 (Oxc)       |
| Styling        | Tailwind CSS 4 (Vite plugin, CSS-only)      |
| HTTP           | axios 1.7                                   |
| Data fetching  | @tanstack/react-query 5                     |
| Forms          | react-hook-form 7 + @hookform/resolvers + Zod 4 |
| Tests          | Vitest 4 + @testing-library/react 16 + jsdom |
| Lint           | ESLint 10 + typescript-eslint 8 + react-hooks + react-refresh |

## Domain-driven layout

```
src/
├── main.tsx                    # entry — createRoot + QueryClientProvider
├── App.tsx                     # composes PostList + PostForm
├── index.css                   # @import "tailwindcss";
│
├── modules/                    # DOMAIN-DRIVEN — one folder per backend module
│   └── posts/                  # 1:1 mapping with a hypothetical "posts service"
│       ├── entities/
│       │   ├── post.ts         # PostEntity + PostEntity.fromJson(model)
│       │   └── index.ts
│       ├── enums/
│       │   └── index.ts        # domain enums (empty in scaffold)
│       ├── models.ts           # PostModel (snake_case API contract)
│       ├── services.ts         # listPosts(), getPost(id), createPost()
│       ├── factories.ts        # CreatePostFormSchema (Zod) + inferred types
│       └── index.ts            # barrel
│
├── hooks/                      # TanStack Query hooks, consume services from modules
│   ├── usePosts.ts
│   └── usePost.ts
│
├── components/                 # UI components
│   ├── PostList.tsx
│   ├── PostList.test.tsx
│   └── PostForm.tsx
│
├── lib/                        # cross-cutting utilities
│   ├── axios.ts                # createAxiosInstance() + ApiError
│   ├── env.ts                  # getPostsApiUrl() — single source of env access
│   └── utils.ts                # cn() (clsx + tailwind-merge)
│
└── test/
    └── setup.ts                # @testing-library/jest-dom + cleanup
```

### The Models → Entities pipeline

Backend returns snake_case `PostModel` → `PostEntity.fromJson(model)` transforms to camelCase `PostEntity` → components consume entities. This keeps backend naming out of the UI and gives domain logic a clear home.

### Query key convention

`['<DOMAIN>/<FEATURE>/<ACTION>', payload]` — e.g. `['POSTS/LIST']`, `['POSTS/GET', { id }]`. Makes it trivial to invalidate all queries in a domain with `queryClient.invalidateQueries({ queryKey: ['POSTS'] })`.

## Quick start

```bash
nvm use
pnpm install
cp .env.example .env
pnpm dev
```

Open `http://localhost:5173`.

## Scripts

| Script             | What it does                                |
| ------------------ | ------------------------------------------- |
| `pnpm dev`         | Vite dev server                             |
| `pnpm build`       | `tsc -b && vite build` → `dist/`            |
| `pnpm preview`     | Preview the production build                |
| `pnpm typecheck`   | `tsc -b --noEmit`                           |
| `pnpm lint`        | ESLint over `src/`                          |
| `pnpm format`      | Prettier write                              |
| `pnpm test`        | Vitest, single run                          |
| `pnpm test:watch`  | Vitest watch                                |

## Adding a new domain

1. Create `src/modules/<domain>/` with `entities/`, `models.ts`, `services.ts`, `factories.ts`, `enums/`, `index.ts`.
2. Define `<Entity>Model` in `models.ts` matching the backend response shape (snake_case).
3. Define `<Entity>` interface + `<Entity>.fromJson(model)` transformer in `entities/<entity>.ts`.
4. Write `services.ts` async functions that call axios and return entities.
5. Define Zod form schemas in `factories.ts` using `z.infer<typeof XxxSchema>`.
6. Add TanStack Query hooks in `src/hooks/` with the `['<DOMAIN>/<ACTION>', ...]` key convention.
7. Consume the hooks in components. Components should never call services directly — use hooks.

## Environment variables

| Var                   | Required | Default                              |
| --------------------- | -------- | ------------------------------------ |
| `VITE_POSTS_API_URL`  | No       | `https://jsonplaceholder.typicode.com` |

All env var access goes through `src/lib/env.ts`. Never read `import.meta.env` directly outside that file.

## shadcn/ui

`components.json` is pre-configured. Add primitives on demand:

```bash
npx shadcn@latest add button input form card
```

Scaffold does not pre-install shadcn components — keep it lean and only add what the project actually uses.

## Docker

```bash
docker build -t react-vite-scaffold .
docker run --rm -p 8080:80 react-vite-scaffold
```

Multi-stage build: Vite build in `node:22-alpine`, static assets served by `nginx:1.27-alpine` with an SPA fallback + aggressive static caching.

## Conventions

See [`CLAUDE.md`](CLAUDE.md) and the global rules in `~/.claude/rules/`.
