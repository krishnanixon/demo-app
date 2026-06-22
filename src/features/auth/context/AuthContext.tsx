import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from '../../../constants';
import { createApiClient } from '../../../services/api';
import {
  getStorageString,
  removeStorageKey,
  setStorageString,
} from '../../../services/storage';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  api: ReturnType<typeof createApiClient>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadStoredUser(): AuthUser | null {
  const raw = getStorageString(AUTH_USER_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const signOut = useCallback(() => {
    setUser(null);
    setToken(null);
    removeStorageKey(AUTH_TOKEN_KEY);
    removeStorageKey(AUTH_USER_KEY);
  }, []);

  const api = useMemo(
    () =>
      createApiClient({
        getAccessToken: () => token,
        onUnauthorized: signOut,
      }),
    [token, signOut],
  );

  useEffect(() => {
    const storedToken = getStorageString(AUTH_TOKEN_KEY);
    const storedUser = loadStoredUser();
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
    }
    setIsLoading(false);
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!email.trim() || !password.trim()) {
      throw new Error('Email and password are required');
    }

    // Demo auth — replace with api.post('/auth/login', { email, password })
    await new Promise<void>(resolve => setTimeout(resolve, 600));

    const nextUser: AuthUser = {
      id: 'demo-user',
      email: email.trim(),
      name: email.split('@')[0] ?? 'User',
    };
    const nextToken = `demo-token-${Date.now()}`;

    setStorageString(AUTH_TOKEN_KEY, nextToken);
    setStorageString(AUTH_USER_KEY, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(user && token),
      signIn,
      signOut,
      api,
    }),
    [user, token, isLoading, signIn, signOut, api],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
