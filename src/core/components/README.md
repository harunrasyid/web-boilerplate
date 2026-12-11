# Core Components

This directory contains **core UI components** that define the fundamental structure and layout of your application. Components declared here, can ONLY be used within core components. Module and shared folder cannot import or use it.

## Purpose

Core components are architectural elements that:

- Provide the main application shell/layout
- Wrap the entire application or major sections
- Define the overall user interface framework

## Current Components

### `app-layout/`

The main application layout component that wraps all routes. Includes the theme toggle and provides the basic page structure.

## Usage Pattern

Core components are typically used in your routing configuration:

```tsx
import { AppLayout } from '@/core/components/app-layout'

// In your router

;<Route element={<AppLayout />}>{/* Your routes here */}</Route>
```

## Adding New Core Components

When adding a new core component:

1. Create a new folder with the component name (kebab-case)
2. Include the component file, types, and tests
3. Export from an `index.ts` file
4. Document the component's purpose and usage

## Best Practices

- Keep core components **structural** and **layout-focused**
- Avoid business logic in core components
- Use composition to allow flexibility
- Ensure core components only used in core folder
