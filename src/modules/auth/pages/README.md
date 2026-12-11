# Auth Pages

This directory contains the **page components** for the authentication module.

## Purpose

> [!NOTE]
> These are **example pages** demonstrating the boilerplate structure. Replace with your actual authentication pages.

## Current Pages

### `login-page/`

Example login page component structure.

### `register-page/`

Example registration page component structure.

## Page Organization Pattern

Each page follows this structure:

```
page-name/
├── PageName.tsx    # Main page component
└── index.ts        # Export file
```

For more complex pages, you can add:

```
page-name/
├── PageName.tsx
├── index.ts
├── components/     # Page-specific components
├── hooks/          # Page-specific hooks
├── types/          # Page-specific types
└── utils/          # Page-specific utilities
```

## Adding New Auth Pages

Common authentication pages to consider:

- **Forgot Password** - Password reset request
- **Reset Password** - Password reset form
- **Verify Email** - Email verification
- **Two-Factor Auth** - 2FA setup/verification
- **Account Setup** - Post-registration setup

## Best Practices

- Keep pages **focused** on rendering and user interaction
- Move business logic to **services** or **hooks**
- Use **shared components** from `/src/shared/components` when possible
- Keep page-specific components in a `components/` subfolder
- Export pages through `index.ts` for cleaner imports

## Related

- [`/src/modules/auth`](../README.md) - Auth module overview
- [`/src/modules/dashboard/pages`](../../dashboard/pages/README.md) - Another example of page organization
