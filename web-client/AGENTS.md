# AGENTS.md

## Project Overview

This is a React + TypeScript frontend application.

Primary goals:

- Maintainable feature-based architecture
- Strong type safety
- Reusable UI components
- Clear separation between UI, API access, and business logic
- UI that adheres to [Material Design 3](https://m3.material.io/)

## Technology Stack

- React
- TypeScript
- React Router
- Material UI (Material Design 3)
- Axios
- Vite

## Material Design 3

All UI work must follow **Material Design 3** (M3). Use MUI as the implementation layer, not a separate visual language.

### Theme and tokens

- Configure the app theme for M3 (MUI `createTheme` with the Material 3 color system and typography scale).
- Use theme tokens for color, typography, spacing, shape, and elevation—do not hardcode one-off hex values or pixel spacing in components.
- Prefer semantic roles (`primary`, `onSurface`, `surfaceContainer`, etc.) over raw palette slots when choosing colors.

### Components and patterns

- Prefer MUI components (`Button`, `Card`, `TextField`, `AppBar`, etc.) before building custom primitives.
- Follow M3 layout and interaction patterns: clear hierarchy, consistent touch targets, accessible focus states, and meaningful motion (subtle, purposeful).
- Use M3 component variants and sizes as defined by the design system (e.g. filled / outlined / text buttons) instead of inventing new variants.

### Accessibility

- Meet contrast and labeling expectations from M3 and MUI defaults.
- Do not remove focus indicators or ARIA attributes for styling reasons.

### References

- [Material Design 3](https://m3.material.io/)
- [MUI Material 3 guide](https://mui.com/material-ui/guides/material-3/)

## Project Structure

src/
├── components/
├── hooks/
├── pages/
├── services/
├── types/
└── App.tsx

### components/

UI components. Styling must stay within the M3 theme and MUI component APIs (see **Material Design 3** above).

Each component should contain:

- components/
- hooks/
- api/
- types.ts

Keep component code self-contained.

### hooks/

Custom hooks.

### pages/

Page components.

Pages should compose component components and avoid business logic.

## Coding Rules

### Components

Prefer arrow function components. Use `sx`, theme overrides, or MUI slots—not ad hoc CSS that bypasses the M3 token system unless there is no MUI equivalent.

Example:

```tsx
export const UserList = () => {
  return <div />;
};
```

### Hooks

Custom hooks should:

- Start with use
- Encapsulate data fetching
- Encapsulate feature-specific state

Example:

```tsx
export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  return { users, setUsers };
};
```

### Types

Prefer explicit TypeScript interfaces.

Example:

```ts
export interface User {
  id: string;
  name: string;
}
```

Avoid using any.

### Imports

Prefer absolute imports when configured.

Example:

```ts
import { Button } from "@/components/Button";
```

## Testing

Prioritize:

1. Hooks
2. Utility functions
3. Business logic

Avoid brittle UI snapshot tests.

## When Adding New Features

Create:

src/services/<service-name>/<service-name>Service.ts

Keep related code within the service.

Do not place service-specific code inside components/.
