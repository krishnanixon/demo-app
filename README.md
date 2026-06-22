# Enterprise App Starter

A reusable React Native starter with an enterprise UI kit, navigation, auth scaffold, API layer, and theme system.

## Stack

- **React Native 0.86** + TypeScript
- **Design system** — 50+ themed components (Shadcn-inspired)
- **React Navigation** — auth stack + main tabs
- **MMKV** — theme + session persistence
- **Reanimated** — animations
- **Storybook** — on-device component docs

## Quick start

```bash
yarn install
cd ios && pod install && cd ..
yarn ios    # or yarn android
```

## Project structure

```
src/
├── components/     # UI component library
├── theme/          # Design tokens + ThemeProvider
├── features/       # Feature modules (auth, etc.)
├── navigation/     # React Navigation setup
├── providers/      # AppProviders (theme, toast, auth, errors)
├── services/       # API client + storage
├── config/         # Environment config
├── screens/        # App screens (dashboard, settings, showcase)
└── index.ts        # Public API
```

## App shell

`App.tsx` uses `AppProviders` and `RootNavigator`:

- **Unauthenticated** → Login screen (demo auth — any email/password)
- **Authenticated** → Main tabs: Dashboard, Components, Settings

### Providers

`AppProviders` composes:

1. `GestureHandlerRootView`
2. `SafeAreaProvider`
3. `ThemeProvider`
4. `ToastProvider`
5. `AuthProvider`
6. `ErrorBoundary`
7. `NavigationContainer` (theme-aware)

## Configuration

Copy `.env.example` values into `src/config/env.ts` or wire [react-native-config](https://github.com/lugg/react-native-config) for native env files.

| Variable | Default | Description |
|----------|---------|-------------|
| `API_BASE_URL` | `https://api.example.com/v1` | REST API base URL |
| `API_TIMEOUT_MS` | `15000` | Request timeout |

## API client

```tsx
import { useAuth } from './src';

function MyScreen() {
  const { api } = useAuth();

  const loadData = async () => {
    const data = await api.get<{ items: string[] }>('/items');
    return data;
  };
}
```

Or create a standalone client:

```tsx
import { createApiClient } from './src';

const api = createApiClient({
  baseUrl: 'https://api.example.com/v1',
  getAccessToken: () => token,
});
```

## Auth

Replace demo `signIn` in `src/features/auth/context/AuthContext.tsx` with your API:

```tsx
const response = await api.post<{ token: string; user: AuthUser }>('/auth/login', {
  email,
  password,
});
```

## Adding a feature

1. Create `src/features/my-feature/`
2. Add screens + hooks/context
3. Register routes in `src/navigation/`
4. Export from `src/index.ts` if needed publicly

## Storybook

```bash
yarn storybook
# Swap App import in index.js to use Storybook when needed
```

## Docs

See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for component and theme documentation.

## Scripts

| Command | Description |
|---------|-------------|
| `yarn start` | Metro bundler |
| `yarn ios` | Run iOS |
| `yarn android` | Run Android |
| `yarn test` | Jest tests |
| `yarn lint` | ESLint |
| `yarn storybook` | Storybook dev server |
