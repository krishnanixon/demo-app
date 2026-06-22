import { createMMKV } from 'react-native-mmkv';

export const appStorage = createMMKV({ id: 'enterprise-app' });

export function getStorageString(key: string): string | undefined {
  return appStorage.getString(key);
}

export function setStorageString(key: string, value: string): void {
  appStorage.set(key, value);
}

export function removeStorageKey(key: string): void {
  appStorage.remove(key);
}
