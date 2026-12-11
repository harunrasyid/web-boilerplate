# Admin Page

An **example complex page** demonstrating how to organize a feature-rich page with multiple sub-folders.

## Purpose

> [!NOTE]
> This is an **example page** showing the organizational pattern for complex pages. Replace with your own pages.

This page demonstrates:

- How to structure a page with multiple concerns
- When and how to use sub-folders
- Separating different types of code (hooks, services, types, utils)

## Structure

```
admin-page/
├── AdminPage.tsx       # Main page component
├── index.ts            # Export file
├── constants/          # Page-specific constants
├── hooks/              # Page-specific custom hooks
├── services/           # Page-specific API calls
├── types/              # Page-specific TypeScript types
└── utils/              # Page-specific utility functions
```

## Sub-Folder Purposes

### `constants/`

Store page-specific configuration and constant values:

- Table column definitions
- Form field configurations
- Enum values
- Default settings

### `hooks/`

Custom React hooks specific to this page:

- Data fetching hooks
- Form state management
- UI state hooks
- Side effect handlers

### `services/`

API calls and data operations:

- CRUD operations
- Data transformations
- API client functions
- Business logic

### `types/`

TypeScript type definitions:

- Interface definitions
- Type aliases
- Prop types
- API response types

### `utils/`

Helper functions and utilities:

- Data formatting
- Validation functions
- Calculation helpers
- Pure utility functions

## Usage Pattern

This organizational pattern helps when:

- The page has significant business logic
- Multiple API endpoints are involved
- Complex state management is needed
- The page has many TypeScript types
- Helper functions are page-specific

## Scaling Down

Not every page needs all these folders. Start with just:

```
page-name/
├── PageName.tsx
└── index.ts
```

Add folders only when:

- The code is getting complex
- Organization would improve clarity

## Related

- [`/src/modules/dashboard/pages/summary-page`](../summary-page/README.md) - Simpler page example
- [`/src/modules/dashboard/pages`](../README.md) - Pages overview
