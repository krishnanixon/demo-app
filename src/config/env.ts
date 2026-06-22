/**
 * App environment configuration.
 * Override values per build flavor or wire react-native-config later.
 */
export type AppEnvironment = 'development' | 'staging' | 'production';

export interface EnvConfig {
  environment: AppEnvironment;
  apiBaseUrl: string;
  apiTimeoutMs: number;
  enableApiLogging: boolean;
}

const environment = (__DEV__ ? 'development' : 'production') as AppEnvironment;

export const env: EnvConfig = {
  environment,
  apiBaseUrl: 'https://api.example.com/v1',
  apiTimeoutMs: 15_000,
  enableApiLogging: __DEV__,
};
