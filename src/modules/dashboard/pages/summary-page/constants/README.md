# Summary Page Constants

This directory contains **constant values and configuration** specific to the summary page.

## Purpose

Store page-specific constants:

- Chart configurations
- Display settings
- Default values
- Static data

## Common Use Cases

### Chart Configuration

```tsx
export const CHART_CONFIG = {
  type: 'line',
  height: 300,
  colors: ['#3b82f6', '#10b981', '#f59e0b'],
  legend: {
    show: true,
    position: 'bottom',
  },
}
```

### Display Settings

```tsx
export const SUMMARY_SETTINGS = {
  refreshInterval: 30000, // 30 seconds
  maxItems: 10,
  showTrends: true,
}
```

### Static Data

```tsx
export const METRIC_LABELS = {
  users: 'Total Users',
  revenue: 'Revenue',
  growth: 'Growth Rate',
}

export const TIME_PERIODS = [
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
]
```

## File Organization

```
constants/
├── chart-config.ts     # Chart configurations
└── display-config.ts   # Display settings
```

## Best Practices

- **Use UPPER_SNAKE_CASE** for constant names
- **Group related constants** together
- **Use `as const`** for readonly values
- **Type your constants** - Leverage TypeScript

## Related

- Parent: [`/src/modules/dashboard/pages/summary-page`](../README.md)
- [`/src/modules/dashboard/pages/admin-page/constants`](../../admin-page/constants/README.md) - Another constants example
