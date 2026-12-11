# Core Directory

This directory contains the **core functionality** of the application. It houses application entry point, global CSS, main application routing, and other global settings that will affect your application globally.

## Purpose

The `core` directory is designed to hold:

- **Application-wide layouts** that wrap your entire app
- **Routing utilities** for navigation and access control
- **Core tests** for foundational functionality
- **index.css** for global css setups (Tailwind v4, local design-system layers, shadcn bridge, and active product theme)
- **main.tsx** Application main entrypoint

## Structure

```
core/
├── components/     # Core UI components (layouts, shells)
├── routes/         # Routing utilities and guards
├── tests/          # Routing utilities and guards
├── index.css       # Global css
└── main.tsx        # Application main entrypoint
```

## Key Concepts

### Components

Core components are structural elements that define the overall application layout and user interface shell. Components are used ONLY at the root level of your application

### Routes

Routing utilities, e.g navigation control and access management

### Tests

Core testing utilities and setup files that are shared across the application's test suite.

## Usage Pattern

When building your application:

1. **Customize the core layout** in `components/` to match your design
2. **Configure route guards** in `routes/` with your authentication logic
3. **Extend core tests** with your testing utilities
