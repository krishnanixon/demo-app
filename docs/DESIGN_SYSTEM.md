# Enterprise UI — React Native Component Library

A production-ready, Shadcn-inspired design system for React Native enterprise applications.

## Features

- **Token-based theme system** — Light, dark, and system modes with MMKV persistence
- **50+ components** — Forms, navigation, feedback, data tables, and dashboard widgets
- **CVA-style variants** — Consistent `variant` and `size` APIs across components
- **Reanimated animations** — Subtle press, fade, slide, and scale transitions
- **Accessibility** — 44pt touch targets, screen reader labels, semantic roles
- **Responsive utilities** — Phone, tablet, and large tablet breakpoints
- **Zero UI dependencies** — No Paper, NativeBase, or third-party UI kits

## Quick Start

```tsx
import {
  ThemeProvider,
  ToastProvider,
  Button,
  Input,
  Card,
} from './src';

function App() {
  return (
    <ThemeProvider defaultMode="system">
      <ToastProvider>
        <Card title="Welcome">
          <Input label="Email" placeholder="Enter email" size="md" />
          <Button variant="default" size="md">Save</Button>
        </Card>
      </ToastProvider>
    </ThemeProvider>
  );
}
```

## Theme

Wrap your app with `ThemeProvider`. Toggle themes programmatically:

```tsx
const { setMode, toggleColorScheme } = useThemeControls();
setMode('dark');   // 'light' | 'dark' | 'system'
toggleColorScheme();
```

### Color Tokens

| Token | Light | Dark |
|-------|-------|------|
| background | White | Deep charcoal (#0F0F12) |
| foreground | Zinc 900 | Zinc 50 |
| primary | Zinc 900 | Zinc 50 |
| muted | Zinc 100 | Zinc 800 |
| destructive | Red 500 | Red 500 |
| success | Green 500 | Green 500 |

## Component Variants

All interactive components support:

```
variant: default | secondary | outline | ghost | link | destructive | success | warning
size: sm | md | lg
```

## Storybook

```bash
# Swap App.tsx import to use Storybook
# import Storybook from './.storybook';
npm run storybook
```

## Project Structure

```
src/
├── components/     # 50+ UI components
├── theme/          # Design tokens & ThemeProvider
├── hooks/          # useTheme, useColorScheme, useResponsive
├── utils/          # CVA variants, responsive helpers
├── animations/     # Reanimated presets
├── screens/        # Dashboard & showcase examples
└── index.ts        # Public API
```

## Design Philosophy

Inspired by Shadcn/UI, Linear, Vercel, Stripe, and Notion:

- Neutral color palette with subtle accents
- Soft corners (4–20px radius scale)
- Minimal shadows
- Clean typography hierarchy
- Enterprise dashboard patterns

## License

Internal company use.
