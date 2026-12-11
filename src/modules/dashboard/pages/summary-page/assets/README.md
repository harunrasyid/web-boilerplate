# Summary Page Assets

This directory contains **static files and media** specific to the summary page.

## Purpose

Store page-specific assets:

- Images (PNG, JPG, WebP)
- Icons (SVG)
- Illustrations
- Charts or diagrams
- Other media files

## File Organization

```
assets/
├── icons/
│   ├── chart-icon.svg
│   └── stats-icon.svg
├── images/
│   ├── dashboard-hero.png
│   └── empty-state.svg
└── illustrations/
    └── welcome.svg
```

## Usage

Import assets directly in your components:

```tsx
import chartIcon from './assets/icons/chart-icon.svg'
import heroImage from './assets/images/dashboard-hero.png'

export const SummaryPage = () => {
  return (
    <div>
      <img
        src={heroImage}
        alt="Dashboard"
      />
      <img
        src={chartIcon}
        alt="Chart"
      />
    </div>
  )
}
```

## Best Practices

- **Optimize images** - Compress before adding to the project
- **Use appropriate formats**:
  - SVG for icons and simple graphics
  - PNG for images with transparency
  - JPG for photos
  - WebP for modern browsers
- **Name descriptively** - Use clear, descriptive filenames
- **Organize by type** - Group similar assets in subfolders
- **Consider shared assets** - Move reusable assets to `/public` or `/src/shared`

## Assets vs Public Folder

### Use `/src/modules/.../assets/` when:

- Asset is specific to this page
- Asset is imported in JavaScript/TypeScript
- Asset needs processing by the bundler

### Use `/public/` when:

- Asset is used across multiple modules
- Asset is referenced by URL
- Asset should not be processed by the bundler

## Related

- Parent: [`/src/modules/dashboard/pages/summary-page`](../README.md)
- [`/public`](../../../../../../public/README.md) - Public assets
