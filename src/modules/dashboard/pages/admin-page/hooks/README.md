# Admin Page Hooks

This directory contains **custom React hooks** specific to the admin page.

## Purpose

Page-specific hooks encapsulate:

- Data fetching logic
- Form state management
- UI state and interactions
- Side effects specific to this page

## Common Hook Patterns

### Data Fetching Hook

Use React Query defaults for page data. Do not copy ops-dashboard options (`retry: Infinity`, `refetchInterval`, `gcTime: Infinity`) onto ordinary page fetches. Map in `queryFn` or `select`. Drive first-load UI with `isPending`; keep showing `data` during refetch.

```tsx
export const useAdvice = () => {
  return useQuery({
    queryKey: ['advice'],
    queryFn: async () => mapAdviceResponse(await fetchAdvice()),
  })
}
```

### Form Management Hook

```tsx
export const useAdminForm = () => {
  const { register, handleSubmit, formState } = useForm()

  const onSubmit = async (data) => {
    await saveAdminData(data)
  }

  return { register, handleSubmit: handleSubmit(onSubmit), formState }
}
```

### UI State Hook

```tsx
export const useAdminFilters = () => {
  const [filters, setFilters] = useState({ role: 'all', status: 'active' })

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  return { filters, updateFilter }
}
```

## File Organization

```
hooks/
├── index.ts                # Barrel export
├── useAdminData.ts         # Data fetching
├── useAdminForm.ts         # Form management
└── useAdminFilters.ts      # Filter state
```

## Best Practices

- **Name hooks with `use` prefix** - Follow React conventions
- **Keep hooks focused** - One responsibility per hook
- **Return objects** - Makes it easier to extend later
- **Handle loading/error states** - Provide complete state management
- **Document complex hooks** - Add JSDoc for usage examples

## When to Create a Hook

Create a page-specific hook when:

- Logic is used in multiple places within the page
- State management is complex
- You want to test logic separately from UI
- Side effects need to be encapsulated

## Related

- Parent: [`/src/modules/dashboard/pages/admin-page`](../README.md)
- [`/src/shared/hooks`](../../../../../shared/hooks/README.md) - Shared hooks
