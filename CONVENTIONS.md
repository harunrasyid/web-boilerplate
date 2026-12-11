# Conventions

Practical patterns for this boilerplate. Complements [README.md](README.md) and [ARCHITECTURE.md](ARCHITECTURE.md). Naming details also live in `.cursor/rules/folder-and-file-naming.mdc`.

**A new file should look like the ones already here.**

## Modules are islands

- A module never imports from another module.
- Prefer page folders for page-specific logic. Promote to the module root when a second page in the same module needs it. Promote to `shared/` when a second module needs it.
- Keep demos **flat**: `pages/<page-slug>/`. Do not introduce Module → Sub-module → Page nesting unless a product IA requires it.

## Routing files

- Module route entry: `src/modules/<feature>/pages/Router.tsx` (default export `RouteObject[]`).
- Use `ROUTES` from `@/shared/constants/routes`.
- Mark unauthenticated top-level routes with `handle: { public: true }` only.
- Lazy-load page components.

## API

- App API calls go through `import ax from '@/shared/utils/ax'`.
- Do not override `ax` `baseURL` to third-party origins.
- Keep env keys in `.env.example` in sync when you add Vite env vars.

## Extract on the second copy

When the same markup or logic appears in **2+** places, pull it into one small component/helper. When it appears once, leave it inline.

## UI and tokens

- Prefer local design-system token utilities (`text-heading-h4`, `text-text-primary-default`, `rounded-100`) and vendored shadcn primitives under `@/shared/vendors/shadcn` on product screens.
- Local shadcn primitives stay under `@/shared/vendors/shadcn`.
- Prefer CSS variables / token classes over hard-coded hex.

## Semantic HTML and accessibility

Required on every TSX change. Full rule: `.cursor/rules/semantic-html.mdc`.

- Prefer `header`, `nav`, `main`, `section`, `ul`/`li`, `p`, and headings over wrapper `div`s.
- The app shell owns `<main>`. Pages use `<section>` and exactly one `<h1>`.
- Interactive controls need an accessible name. Icon-only buttons use `aria-label`. Decorative icons use `aria-hidden`.
- Do not use clickable `div`s. External links that open a new tab set `rel="noopener noreferrer"`.

## Tests

- Co-locate `*.test.ts` / `*.test.tsx` next to the code under test.
- Storybook stories: `*.stories.tsx` next to the component.
