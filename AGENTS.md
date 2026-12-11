# Project agent instructions

Guidance for AI coding agents working in this repository.

## Project

Web boilerplate — Vite + React 19 + TypeScript SPA. Tailwind CSS v4, local design-system tokens + vendored shadcn/Base UI, TanStack Query, React Router, Vitest, Storybook.

## Commands

```bash
npm run dev            # Vite dev server
npm run build          # tsc -b && vite build
npm run typecheck      # tsc -b
npm run lint           # eslint .
npm test               # vitest run
npm run storybook      # Storybook on :6006
```

Pre-commit (husky) runs `npm run typecheck` then lint-staged (eslint --fix, prettier, vitest related).

Requires `.env` with `VITE_API_BASE_URL` (and optional `VITE_API_PREFIX`).

## Architecture

Read [ARCHITECTURE.md](ARCHITECTURE.md), [CONVENTIONS.md](CONVENTIONS.md), [README.md](README.md), and `.cursor/rules/`.

- `core/` — entry, CSS, root router, shells, guards
- `modules/` — feature domains; flat `pages/<page-slug>/`; route entry is `pages/Router.tsx`
- `shared/` — cross-module code (API client, constants, vendors)

Routing: `pages/Router.tsx` auto-discovered; paths from `@/shared/constants/routes`.  
API: application HTTP through `@/shared/utils/ax` with credentials.

## Conventions

- Path alias: `@/*` → `src/*`
- Modules must not import sibling modules
- Prefer local design-system token utilities and vendored shadcn primitives under `shared/vendors/shadcn`
- Extract shared helpers on the second copy, not before
- Semantic HTML and accessible names: `.cursor/rules/semantic-html.mdc` (one `h1` per view, real `nav`/`button`/`a`, icon-only controls labeled)
