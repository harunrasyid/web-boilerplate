# Summary Page

An **example simpler page** demonstrating a more straightforward page organization.

## Purpose

> [!NOTE]
> This is an **example page** showing a simpler organizational pattern. Replace with your own pages.

This page demonstrates:

- A less complex page structure
- When you don't need all the sub-folders
- Organizing assets and constants for a page

## Structure

```
summary-page/
├── SummaryPage.tsx     # Main page component
├── index.ts            # Export file
├── assets/             # Page-specific images/files
└── constants/          # Page-specific constants
```

## When to Use This Pattern

Use a simpler structure when:

- The page has minimal business logic
- No custom hooks are needed
- API calls are simple or few
- Limited TypeScript types
- Few or no utility functions

## Sub-Folders

### `assets/`

Store page-specific static files:

- Images
- Icons
- SVG files
- Other media

### `constants/`

Store page-specific configuration:

- Chart configurations
- Display options
- Default values

## Growing Complexity

If the page grows more complex, add folders as needed:

```
summary-page/
├── SummaryPage.tsx
├── index.ts
├── assets/
├── constants/
├── components/         # Add when you have page-specific components
├── hooks/              # Add when you need custom hooks
└── services/           # Add when you have API calls
```

## Best Practices

- **Start simple** - Don't over-engineer
- **Add folders when needed** - Not preemptively
- **Keep it focused** - If it's getting complex, consider splitting
- **Use shared code** - Move reusable code to shared directories

## Related

- [`/src/modules/dashboard/pages/admin-page`](../admin-page/README.md) - Complex page example
- [`/src/modules/dashboard/pages`](../README.md) - Pages overview
