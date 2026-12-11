# Shared Utils

Utility functions and helpers used across the application.

## Current Files

### `ax/`

Cookie-session **Axios client** for the application API:

- `baseURL` = `VITE_API_BASE_URL` + `VITE_API_PREFIX` (prefix defaults to `/api/v1`)
- `withCredentials: true`
- Throws when response envelope has `success: false`
- On `401`, redirects once to `ROUTES.auth.login`
- Default **15s** request timeout

**Do not** override `baseURL` to third-party origins. Use `fetch` or a separate client for public/external APIs.

## API Client Usage

```tsx
import ax from '@/shared/utils/ax'

const { data } = await ax.get('/users')
await ax.post('/users', { name: 'Jane' })
```

### Third-party / public APIs

```tsx
const response = await fetch('https://api.example.com/data')
if (!response.ok) throw new Error(`Request failed: ${response.status}`)
const data = await response.json()
```

## Environment

Copy `.env.example` to `.env`:

```ini
VITE_API_BASE_URL=http://localhost:8080
VITE_API_PREFIX=/api/v1
```

The app throws at startup if `VITE_API_BASE_URL` is missing or empty.

## File Organization

```
utils/
├── ax/
│   ├── index.ts    # Axios client
│   └── ax.test.ts
└── README.md
```

## Best Practices

- Keep helpers pure where possible
- Type everything
- Co-locate unit tests
- Never send app credentials to third-party hosts via `ax`
