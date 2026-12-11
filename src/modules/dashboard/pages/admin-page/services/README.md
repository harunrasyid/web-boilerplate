# Admin Page Services

This directory contains **API calls and business logic** specific to the admin page.

## Purpose

Services handle:

- API requests and responses
- Data fetching and mutations
- Business logic operations
- Data transformations

## Common Service Patterns

### CRUD Operations

```tsx
export const adminService = {
  getAll: () => apiCall('/admin/users'),
  getById: (id: string) => apiCall(`/admin/users/${id}`),
  create: (data: User) => apiCall('/admin/users', 'POST', data),
  update: (id: string, data: Partial<User>) =>
    apiCall(`/admin/users/${id}`, 'PUT', data),
  delete: (id: string) => apiCall(`/admin/users/${id}`, 'DELETE'),
}
```

### Data Fetching

```tsx
export const fetchAdminData = async (filters?: Filters) => {
  const response = await apiCall('/admin/data', 'GET', undefined, {
    params: filters,
  })
  return response
}
```

### Third-party / public APIs

Use `fetch` or a dedicated client without auth interceptors — **not** `apiCall` with a foreign `baseURL`:

```tsx
export const fetchPublicAdvice = async () => {
  const response = await fetch('https://api.adviceslip.com/advice')
  if (!response.ok) {
    throw new Error(`Failed to fetch advice: ${response.status}`)
  }
  return response.json()
}
```

See [`api.ts`](./api.ts) in this folder for the template example.

### Business Logic

```tsx
export const processAdminAction = async (action: Action) => {
  // Validate
  if (!isValidAction(action)) throw new Error('Invalid action')

  // Process
  const result = await apiCall('/admin/actions', 'POST', action)

  // Transform
  return transformResult(result)
}
```

## File Organization

```
services/
├── index.ts                # Barrel export
├── admin-service.ts        # Main CRUD operations
├── admin-actions.ts        # Special actions
└── admin-reports.ts        # Report generation
```

## Best Practices

- **Use the shared API client** for your app API — import from `/src/shared/utils/ax`
- **Use `fetch` for third-party hosts** — do not override `baseURL` on `apiCall`
- **Group related operations** - Create service objects
- **Handle errors** - Let errors bubble up or handle specifically
- **Type everything** - Use TypeScript for requests and responses
- **Keep services pure** - No React hooks or component logic

## Service vs Hook

- **Services** - Pure functions for API calls and logic
- **Hooks** - React-specific state management and side effects

```tsx
// Service (pure function)
export const fetchUsers = () => apiCall('/users')

// Hook (uses the service)
export const useUsers = () => {
  const [users, setUsers] = useState([])
  useEffect(() => {
    fetchUsers().then(setUsers)
  }, [])
  return users
}
```

## Related

- Parent: [`/src/modules/dashboard/pages/admin-page`](../README.md)
- [`/src/shared/utils/ax`](../../../../../shared/utils/README.md) - API client
