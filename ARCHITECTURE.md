# Architecture

How this **web boilerplate** is put together. Day-to-day patterns live in [CONVENTIONS.md](CONVENTIONS.md). Agent entrypoint: [AGENTS.md](AGENTS.md).

These conventions apply to **this repository**. Product apps may add project-local IA such as Module → Sub-module → Page; that nesting is **not** required here.

## Layers

```
src/
├── core/      # bootstrap: entry, CSS, root router, app shells, guards
├── modules/   # business domains — features live here
└── shared/    # generic code used by 2+ modules
```

### Layer boundaries

Dependency direction: `core` → `shared`, `modules` → `shared`. `shared` imports neither `core` nor `modules`. Modules never import from other modules.

Allowed router wiring:

| From | May import | Why |
| --- | --- | --- |
| `src/core/router/**` | discovered `modules/**/pages/Router.tsx` (via glob) | Composition root |
| `src/modules/*/pages/Router.tsx` | `@/core/routes/role-guard/**`, `@/core/routes/protected-route/**` | Module routes wrap pages in app-owned guards |

Anything else between `core` and `modules` should move to `shared/`.

## Routing

- Root: [`src/core/router/Router.tsx`](src/core/router/Router.tsx) uses `createBrowserRouter` + `RouterProvider`.
- Discovery: `import.meta.glob('../../modules/**/pages/Router.tsx', { eager: true })`.
- Classification: [`splitModuleRoutes`](src/core/routes/split-module-routes.ts) — fail-closed. Only `handle: { public: true }` is public; everything else is behind `ProtectedRoute`.
- Paths: central [`ROUTES`](src/shared/constants/routes.ts). Prefer these over string literals.

## API client

- Cookie-session Axios client: [`src/shared/utils/ax`](src/shared/utils/ax/index.ts).
- Env: `VITE_API_BASE_URL` (required) + `VITE_API_PREFIX` (default `/api/v1`).
- `withCredentials: true`. Do not send Bearer tokens from this client.
- Third-party APIs: use `fetch` or a separate client (see the advice demo).

## Design system

The local design-system layers are wired in [`src/core/index.css`](src/core/index.css): Tailwind v4, `shadcn/tailwind.css`, shared token/bridge layers under `src/core/styles/`, and one product theme under `src/core/themes/` (default Product A). See README for switching themes.
