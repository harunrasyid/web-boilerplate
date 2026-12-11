# Shared Hooks

This directory contains **custom React hooks** that provide reusable functionality across the application.

## Purpose

Shared hooks encapsulate:

- Common stateful logic
- Side effects that are reused
- Integration with browser APIs
- Utility hooks for frequent patterns

## Current Hooks

### `useTheme.ts`

A hook for managing theme state (light/dark mode) with persistence.

## Hook Patterns

Common types of shared hooks:

### State Management

```tsx
export const useLocalStorage = (key: string, initialValue: any) => {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
```

### Data Fetching

```tsx
export const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [url])

  return { data, loading, error }
}
```

### Browser APIs

```tsx
export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const listener = () => setMatches(media.matches)
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [query])

  return matches
}
```

## Best Practices

- **Name with `use` prefix** - Follow React conventions
- **Keep hooks focused** - One responsibility per hook
- **Return objects or arrays** - Make return values clear
- **Handle cleanup** - Return cleanup functions from useEffect
- **Type everything** - Use TypeScript generics where appropriate
- **Document usage** - Add JSDoc with examples

## File Organization

```
hooks/
├── index.ts                # Barrel export
├── useTheme.ts             # Theme management
├── useLocalStorage.ts      # Local storage hook
├── useDebounce.ts          # Debounce hook
└── useMediaQuery.ts        # Media query hook
```

## Usage Example

```tsx
import { useTheme } from '@/shared/hooks/useTheme'

export const MyComponent = () => {
  const { theme, toggleTheme } = useTheme()

  return <button onClick={toggleTheme}>Toggle Theme ({theme})</button>
}
```

## When to Create a Shared Hook

Create a shared hook when:

- ✅ Logic is used in 2+ modules
- ✅ Hook is generic and configurable
- ✅ Hook provides infrastructure (auth, theme, etc.)

Keep in module when:

- ❌ Hook is only used in one module
- ❌ Hook contains module-specific business logic

## Related

- [`/src/shared`](../README.md) - Shared resources overview
- [`/src/modules/.../hooks`](../../modules/dashboard/pages/admin-page/hooks/README.md) - Module-specific hooks example
