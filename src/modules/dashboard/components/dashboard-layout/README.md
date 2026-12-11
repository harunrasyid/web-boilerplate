# Dashboard Layout

An **example layout component** demonstrating module-specific layouts.

## Purpose

> [!NOTE]
> This is an **example component** showing how to create layouts specific to a feature module.

This component demonstrates:

- Creating a layout that wraps multiple pages within a module
- Nesting layouts (AppLayout → DashboardLayout → Page)
- Adding module-specific navigation or UI elements

## Files

- `DashboardLayout.tsx` - Layout component
- `DashboardLayout.test.tsx` - Component tests
- `index.ts` - Export file

## How It Works

The DashboardLayout uses React Router's `<Outlet />` to render child routes:

```tsx
export const DashboardLayout = () => {
  return (
    <div>
      {/* Dashboard-specific header, sidebar, etc. */}
      <Outlet /> {/* Child pages render here */}
    </div>
  )
}
```

## Usage Pattern

Use this layout in your router configuration:

```tsx
import { DashboardLayout } from '@/modules/dashboard/components/dashboard-layout'

;<Route element={<AppLayout />}>
  <Route
    path="/dashboard"
    element={<DashboardLayout />}>
    {/* Child paths are relative so aliases (e.g. `/`) can reuse the same layout */}
    <Route
      index
      element={<SummaryPage />}
    />
    <Route
      path="admin"
      element={<AdminPage />}
    />
  </Route>
</Route>
```

## Layout Nesting

This pattern allows multiple levels of layouts:

```
AppLayout (root layout)
  └── DashboardLayout (module layout)
      └── Page (actual content)
```

Each layout can add its own:

- Navigation elements
- Headers/footers
- Sidebars
- Breadcrumbs
- Context providers

## Customization

To create your own module layout:

1. **Add navigation**:

   ```tsx
   <nav>
     <NavLink
       to="."
       end>
       Summary
     </NavLink>
     <NavLink to="admin">Admin</NavLink>
   </nav>
   ```

2. **Add a sidebar**:

   ```tsx
   <div className="flex">
     <aside>{/* Sidebar content */}</aside>
     <main>
       <Outlet />
     </main>
   </div>
   ```

3. **Add context providers**:
   ```tsx
   <DashboardProvider>
     <Outlet />
   </DashboardProvider>
   ```

## Related

- [`/src/core/components/app-layout`](../../../../core/components/app-layout/README.md) - Root application layout
- [`/src/modules/dashboard`](../../README.md) - Dashboard module overview
