# Core Tests

This directory contains **core testing utilities** and setup files that are shared across the application's test suite.

## Purpose

The core tests directory is designed to hold:

- **Test utilities** - Helper functions for testing
- **Test setup files** - Global test configuration
- **Mock factories** - Reusable mock data generators
- **Custom matchers** - Extended test assertions
- **Test wrappers** - Components that wrap tests with providers

## Usage Pattern

Place shared testing utilities here that are used across multiple test files:

```tsx
// Example: Test wrapper with providers
export const renderWithProviders = (ui: ReactElement) => {
  return render(
    <ThemeProvider>
      <RouterProvider>{ui}</RouterProvider>
    </ThemeProvider>
  )
}

// Example: Mock data factory
export const createMockUser = (overrides = {}) => ({
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  ...overrides,
})
```

## Organization

Organize test utilities by purpose:

```
tests/
├── setup.ts              # Global test setup
├── test-utils.tsx        # Rendering utilities
├── mocks/                # Mock data and factories
│   ├── user.ts
│   └── api.ts
└── matchers/             # Custom test matchers
    └── custom-matchers.ts
```

## Best Practices

- **Keep utilities generic** - Make them reusable across different tests
- **Document utilities** - Add JSDoc comments explaining usage
- **Export from index** - Make imports cleaner with barrel exports
- **Version control mocks** - Keep mock data consistent across tests

## Related

- Individual component tests are located alongside their components
- Module-specific test utilities should be in the module's test directory
