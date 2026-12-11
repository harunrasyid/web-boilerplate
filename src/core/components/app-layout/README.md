# AppLayout Component

The **AppLayout** component provides the main structural layout for the entire application.

## Purpose

This component serves as the root layout wrapper that:

- Defines the overall page structure
- Provides consistent styling across all routes
- Integrates the theme toggle functionality
- Uses React Router's `<Outlet />` to render child routes

## Files

- `AppLayout.tsx` - Main component implementation
- `index.ts` - Export file

## Component Structure

```tsx
<div className="flex h-screen w-screen">
  <main className="flex-1">
    <Outlet /> {/* Child routes render here */}
  </main>

  <div className="absolute left-4 bottom-4">
    <ToggleTheme /> {/* Theme switcher */}
  </div>
</div>
```

## Usage

This component is typically used at the root of your routing configuration:

```tsx
import { AppLayout } from '@/core/components/app-layout'

;<Route element={<AppLayout />}>
  <Route
    path="/"
    element={<HomePage />}
  />
  <Route
    path="/about"
    element={<AboutPage />}
  />
  {/* Other routes */}
</Route>
```

## Customization

To customize the layout for your project:

1. **Modify the structure** - Add headers, footers, or sidebars as needed
2. **Adjust styling** - Update className values to match your design
3. **Add global elements** - Include navigation, notifications, or other global UI elements
4. **Remove theme toggle** - If you don't need theme switching, remove the ToggleTheme component

## Dependencies

- `react-router-dom` - For the `<Outlet />` component
- `@/shared/components/toggle-theme` - Theme toggle component
- `@/shared/hooks/useTheme` - Theme management hook
