# 📦 Web Boilerplate

A modern web application boilerplate built with **Vite**, **React**, **TypeScript**, and **Tailwind CSS**. This boilerplate provides a solid foundation for building scalable web applications with best practices and modern tooling.

---

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Features](#-features)
- [Design system & product themes](#-design-system--product-themes)
- [Development](#-development)
- [Testing](#-testing)
- [Building](#-building)
- [Deploying](#-deploying)
- [Git Workflow](#-git-workflow)

---

## 🚀 Quick Start

1. Clone repository

```bash
git clone <your-repository-url>
cd web-boilerplate
```

2. Install dependencies

```bash
npm install
```

3. Copy environment file

```bash
cp .env.example .env
```

Edit `.env` and set `VITE_API_BASE_URL` (and optionally `VITE_API_PREFIX`) for your application API.

4. Run development server

```bash
npm run dev
```

---

## ✨ Features

-  **Vite** - Lightning fast build tool
-  **React 19** - Latest React with modern features
-  **Tailwind CSS v4** - Utility-first CSS framework
-  **TypeScript** - Type safety and better DX
-  **Vitest** - Fast unit testing with UI
-  **Storybook** - Component development and documentation
-  **React Query** - Powerful data fetching and caching
-  **React Router v7** - Client-side routing
-  **Local design-system tokens** - Tailwind v4 token utilities + shadcn bridge + swappable product themes (default: Product A)
-  **shadcn/ui** - Local primitives under `src/shared/vendors/shadcn`
-  **Protected Routes** - Route guards and role-based access
-  **Theme Support** - Light/dark mode toggle
-  **Pre-commit Hooks** - Automated linting, formatting, and testing
-  **Modular Architecture** - Feature-based organization

---

## 🎨 Design system & product themes

This boilerplate ships its own local design-system CSS layers on top of Tailwind CSS v4 and vendored shadcn/Base UI primitives:

- `src/core/styles/` — responsive type scale, dimension/radius scales, Tailwind `@theme` token utilities, and the shadcn variable bridge
- `src/core/themes/` — swappable product palettes (`:root` light + `.dark` dark) with self-hosted fonts

Global CSS in `src/core/index.css` imports:

```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import 'shadcn/tailwind.css';
@import './styles/type-scale.css';
@import './styles/dimensions.css';
@import './styles/tokens.css';
@import './styles/shadcn-bridge.css';
@import './themes/theme-a.css';
```

**Default product theme is Product A** (`./themes/theme-a.css`). Each theme file imports its own self-hosted font (`@fontsource/pt-sans` or `@fontsource/plus-jakarta-sans`).

### Switching product themes

Change the theme import in `src/core/index.css` (import exactly one):

| Product | CSS import | Font |
|---|---|---|
| Product A (default) | `@import './themes/theme-a.css';` | PT Sans (`@fontsource/pt-sans`) |
| Product B | `@import './themes/theme-b.css';` | Plus Jakarta Sans (`@fontsource/plus-jakarta-sans`) |
| Product C | `@import './themes/theme-c.css';` | PT Sans (`@fontsource/pt-sans`) |

Example UI usage:

```tsx
import { Button } from '@/shared/vendors/shadcn/components/ui/button'

<Button variant="default">Save</Button>
```

Prefer token utilities such as `text-heading-h4`, `text-text-primary-default`, and `rounded-100` over hard-coded colors.

---

## 💻 Development

### Prerequisites

- Node.js 22.13+ or 24+ and npm 10+
- Git

### Running Development Server

```bash
npm run dev
```

This starts development server at http://localhost:5173

### Project Structure

```
web-boilerplate/
├── .husky/                           # Git hooks configuration
├── .storybook/                       # Storybook configuration
├── public/                           # Static assets
├── src/
│   ├── core/                         # Core application setup
│   │   ├── components/               # Core layouts and shells
│   │   │   └── app-layout/           # Main application layout
│   │   ├── router/                   # createBrowserRouter composition
│   │   │   └── Router.tsx            # Discovers modules/**/pages/Router.tsx
│   │   ├── routes/                   # Guards and route helpers
│   │   │   ├── protected-route/      # Protected route wrapper
│   │   │   └── role-guard/           # Role-based access control
│   │   ├── tests/                    # Core test utilities
│   │   ├── styles/                   # Local design-system CSS layers
│   │   ├── themes/                   # Product A/B/C theme stylesheets
│   │   ├── index.css                 # Global CSS (Tailwind + local design system)
│   │   └── main.tsx                  # Application entry point
│   ├── modules/                      # Feature modules
│   │   ├── auth/                     # Authentication module
│   │   │   └── pages/                # login, register, Router.tsx
│   │   └── dashboard/                # Dashboard module (example)
│   │       ├── components/           # Module-level components
│   │       │   └── dashboard-layout/ # Dashboard layout
│   │       └── pages/                # Dashboard pages + Router.tsx
│   │           ├── Router.tsx        # Module routes
│   │           ├── admin-page/       # Admin page with sub-folders
│   │           └── summary-page/     # Summary page
│   └── shared/                       # Shared resources
│       ├── components/               # Reusable components
│       │   └── toggle-theme/         # Theme toggle component
│       ├── constants/                # Shared constants (ROUTES)
│       ├── hooks/                    # Custom React hooks
│       ├── types/                    # Shared TypeScript types
│       ├── utils/                    # Utility functions (ax client)
│       └── vendors/                  # Third-party integrations
│           └── shadcn/               # shadcn/ui integration
│               ├── components/ui/    # UI primitives
│               └── lib/              # shadcn utilities
├── AGENTS.md                         # Agent entrypoint
├── ARCHITECTURE.md                   # Layer and routing overview
├── CONVENTIONS.md                    # Day-to-day patterns
├── index.html                        # HTML entry point
├── package.json                      # Dependencies and scripts
├── vite.config.ts                    # Vite configuration
├── tsconfig.json                     # TypeScript configuration
└── README.md                         # This file
```


#### Understanding the Architecture

This boilerplate follows a **three-layer architecture** that separates concerns and promotes scalability:

##### 📁 `/src/core` - Application Foundation

The core directory contains the **foundational elements** that affect your entire application globally. This is where the application starts and where global configurations live.

**Key responsibilities:**
- **Application entry point** (`main.tsx`) - Bootstraps the React application
- **Global styling** (`index.css`) - Tailwind v4, local design-system layers, shadcn bridge, and active product theme
- **Application-wide layouts** - Structural components that wrap your entire app
- **Routing infrastructure** - Main routing setup, protected routes, and access control guards
- **Core testing utilities** - Shared test setup and utilities

**When to use:**
- Setting up global layouts that appear on every page
- Configuring route guards and authentication logic
- Adding global CSS or theme configurations
- Creating foundational test utilities

> [!TIP]
> Components in `/src/core` are used ONLY at the root level of your application. They define the overall structure, not feature-specific UI.

📖 **[Read more about Core →](./src/core/README.md)**

---

##### 📁 `/src/modules` - Feature Organization

The modules directory implements a **feature-based architecture** where each module represents a distinct business domain or functionality. This is where your application's features live.

**Key responsibilities:**
- **Self-contained features** - Each module is independent with its own components, pages, and logic
- **Business logic** - Domain-specific code organized by feature rather than technical type
- **Module routing** - Each module manages its own routes via `pages/Router.tsx`

**Module structure:**
```
module-name/
├── components/     # Components shared within THIS module only
├── pages/          # Module pages + Router.tsx
│   └── Router.tsx  # Module route definitions (auto-discovered)
├── hooks/          # Custom hooks for THIS module (optional)
├── services/       # API calls specific to THIS module (optional)
├── types/          # TypeScript types for THIS module (optional)
└── utils/          # Helper functions for THIS module (optional)
```

**When to use:**
- Creating a new feature or business domain (e.g., `orders/`, `inventory/`, `reports/`)
- Adding pages that belong to a specific feature area
- Organizing feature-specific components and logic

> [!IMPORTANT]
> Modules should be **independent** and not import from other modules. Use `/src/shared` for cross-module code.

**Current example modules:**
- `auth/` - Authentication (login, register) - example to demonstrate simple module structure
- `dashboard/` - Dashboard with multiple pages - example showing complex module with sub-folders

📖 **[Read more about Modules →](./src/modules/README.md)**

---

##### 📁 `/src/shared` - Reusable Resources

The shared directory contains **generic, reusable code** used across multiple modules and features. This is your application's utility belt.

**Key responsibilities:**
- **Reusable UI components** - Generic components used by 2+ modules (buttons, modals, forms)
- **Custom React hooks** - Shared hooks like `useTheme`, `useAuth`, `useDebounce`
- **Utility functions** - Pure helper functions and API client configuration
- **Shared types** - TypeScript interfaces used across modules
- **Third-party integrations** - shadcn/ui components and library configurations

**When to use `/src/shared`:**
- ✅ Code is used by **2+ modules**
- ✅ Component/utility is **generic** and not tied to business logic
- ✅ Code provides **infrastructure** (API client, auth utilities)
- ✅ Types are used across multiple modules

**When NOT to use `/src/shared`:**
- ❌ Code is specific to **one feature** → Use module directory instead
- ❌ Component has **business logic** tied to a module → Keep it in that module
- ❌ Code is unlikely to be reused → Keep it local to the module/page

> [!WARNING]
> Avoid putting module-specific code in `/src/shared`. Keep shared code truly generic and reusable.

📖 **[Read more about Shared →](./src/shared/README.md)**

---

For detailed information about each directory:
- [`/src/core`](./src/core/README.md) - Core application structure and setup
- [`/src/modules`](./src/modules/README.md) - Feature modules and architecture
- [`/src/shared`](./src/shared/README.md) - Shared resources and utilities

### File & Folder Naming Standard

1. Folder
   For all folder inside src/ use **kebab case** (example-folder/)

2. .tsx File or File Containing React Component
   Use **pascal case** (ExampleFile.tsx)

3. .ts File
   - Use **camel case** for custom hooks (useHooks)
   - Use **kebab case** file other then custom hooks (string.ts, check-array.ts)

4. File Containing React Component Props
   Always put your props on different files wherever possible. For file naming use **kebab case** with **-props.ts** suffix, to show that this types/interface are component props
   Example:
   - Button.tsx
   - button-props.ts

5. File Containing Types/Interface
   Same with props, always declare your type/interface on different files, with **-types.ts** suffix,
   Example:
   - vehicle-types.ts

### Variable Naming Standard

1. Function, Variable, Constant (that will be assigned on runtime, and might be change during execution) -> **camel case** -> isEmptyArray()
2. Constant that never change during execution => **capitalized snake case** -> BASE_URL
3. Types -> **pascal case** -> BackendReponse
4. Interface -> **pascal case** -> Vehicle
5. Interface or Types that used for component props -> **pascal case** ended with Props -> VehicleProps
6. Boolean -> **camel case** -> isLoading -> boolean variable should be named like a question that can be answered with yes or no answer, e.g isLoading, hasError, canEdit, shouldRefresh, wasSaved, willRedirect

---

## 🧪 Testing

This project uses **Vitest** for unit testing with React Testing Library.

### Running Tests

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Pre-commit Testing

Tests are automatically run on changed files before each commit via **Husky** and **lint-staged**. This ensures code quality and prevents broken code from being committed.

### Writing Tests

Test files should be placed next to the component/function they test with the `.test.ts` or `.test.tsx` extension:

```
ComponentName.tsx
ComponentName.test.tsx
```

### Storybook

This project includes **Storybook** for component development and documentation.

```bash
# Run Storybook development server
npm run storybook

# Build Storybook for production
npm run build-storybook
```

Storybook runs at http://localhost:6006

---

## 🏗️ Building

To build this project run

```bash
npm run build
```

This generates dist/ folder

### Build Configuration

The build process uses Vite configured vanilla configurations

---

## 📦 Deploying

### Dev deployment

<!-- TODO -->

### Prod deployment

<!-- TODO -->

## 🌳 Git Workflow

We use a Git Flow-inspired branching strategy.

### Long Term Branches

#### master

- Always stable and mirror to production
- Protected branch (requires PR to merge)

#### dev

- Active & unclean development branch
- All features and fixes merge here first
- Used by developer and QA for testing
- May be unstable

### Feature Develoment

#### 1. Create a feature branch from dev

```bash
git checkout dev
git pull origin dev
git checkout -b feature/add-tooltip-component
```

#### 2. Develop and commit

```bash
git add .
git commit -m "feat: add Tooltip component with accessibility support"
```

#### 3. Push and create PR

```bash
git push origin feature/add-tooltip-component
```

Create a Pull Request to merge feature/add-tooltip-component → dev.

### Bug Fixes

Follow the same process as features, but use fix/ prefix:

```bash
git checkout -b fix/button-hover-state
```
