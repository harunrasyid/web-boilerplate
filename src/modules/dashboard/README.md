# Dashboard Module

An **example dashboard module** demonstrating how to structure a complex feature with multiple pages and components.

## Purpose

> [!NOTE]
> This is an **example module** to demonstrate the boilerplate's architecture for complex features. Replace with your own features.

This module demonstrates:

- Organizing multiple related pages
- Module-specific components and layouts
- Complex page structure with sub-folders
- How to scale a feature module

## Structure

```
dashboard/
├── components/         # Dashboard-specific components
│   └── dashboard-layout/
├── pages/              # Dashboard pages
│   ├── admin-page/     # Complex page with sub-folders
│   └── summary-page/   # Another example page
```

## Using This as a Template

This module shows patterns for building complex features:

### 1. Module-Specific Layout

The `dashboard-layout/` component demonstrates:

- Creating layouts specific to a module
- Nesting layouts (AppLayout → DashboardLayout → Page)
- Adding navigation, sidebars, or headers for a feature area

### 2. Complex Page Organization

The `admin-page/` demonstrates organizing a complex page:

```
admin-page/
├── AdminPage.tsx       # Main page component
├── constants/          # Page-specific constants
├── hooks/              # Page-specific hooks
├── services/           # Page-specific API calls
├── types/              # Page-specific types
└── utils/              # Page-specific utilities
```

### 3. Simpler Page Organization

The `summary-page/` shows a simpler structure:

```
summary-page/
├── SummaryPage.tsx
├── assets/             # Page-specific images/files
└── constants/          # Page-specific constants
```

## Adapting for Your Project

Replace this example module with your own features:

1. **Rename or remove** the dashboard module
2. **Create new modules** for your actual features (e.g., `user-management`, `analytics`, `settings`)
3. **Follow the patterns** demonstrated here for organizing your features
4. **Scale complexity** as needed - not every page needs all sub-folders

## Key Patterns Demonstrated

- **Feature-based organization** - Group by feature, not by technical type
- **Scalable structure** - Start simple, add folders as complexity grows
- **Module layouts** - Feature-specific layouts for consistent UI
- **Page sub-folders** - Organize complex pages with dedicated folders

## Related

- [`/src/modules`](../README.md) - Modules architecture overview
- [`/src/modules/auth`](../auth/README.md) - Simpler module example
