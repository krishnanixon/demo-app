import { env } from '../../config';
import type { ApiClientConfig, ApiRequestOptions } from './types';
import { ApiError } from './types';

function buildUrl(baseUrl: string, path: string, params?: ApiRequestOptions['params']): string {
  const url = new URL(path.startsWith('http') ? path : `${baseUrl}${path}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

export function createApiClient(config: Partial<ApiClientConfig> = {}) {
  const baseUrl = config.baseUrl ?? env.apiBaseUrl;
  const timeoutMs = config.timeoutMs ?? env.apiTimeoutMs;
  const getAccessToken = config.getAccessToken;
  const onUnauthorized = config.onUnauthorized;

  async function request<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
    const {
      body,
      params,
      timeoutMs: requestTimeout = timeoutMs,
      auth = true,
      headers: customHeaders,
      ...init
    } = options;

    const headers = new Headers(customHeaders);
    if (!headers.has('Content-Type') && body !== undefined) {
      headers.set('Content-Type', 'application/json');
    }
    if (auth) {
      const token = getAccessToken?.();
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeout);

    const url = buildUrl(baseUrl, path, params);

    if (env.enableApiLogging) {
      console.log(`[API] ${init.method ?? 'GET'} ${url}`);
    }

    try {
      const response = await fetch(url, {
        ...init,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type');
      const payload =
        contentType?.includes('application/json')
          ? await response.json()
          : await response.text();

      if (!response.ok) {
        if (response.status === 401) {
          onUnauthorized?.();
        }
        const message =
          typeof payload === 'object' && payload && 'message' in payload
            ? String((payload as { message: string }).message)
            : `Request failed with status ${response.status}`;
        throw new ApiError(message, response.status, undefined, payload);
      }

      return payload as T;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error instanceof Error && error.name === 'AbortError') {
        throw new ApiError('Request timed out', 408);
      }
      throw new ApiError(error instanceof Error ? error.message : 'Network error', 0);
    } finally {
      clearTimeout(timeout);
    }
  }

  return {
    get: <T>(path: string, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
      request<T>(path, { ...options, method: 'GET' }),
    post: <T>(path: string, body?: unknown, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
      request<T>(path, { ...options, method: 'POST', body }),
    put: <T>(path: string, body?: unknown, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
      request<T>(path, { ...options, method: 'PUT', body }),
    patch: <T>(
      path: string,
      body?: unknown,
      options?: Omit<ApiRequestOptions, 'method' | 'body'>,
    ) => request<T>(path, { ...options, method: 'PATCH', body }),
    delete: <T>(path: string, options?: Omit<ApiRequestOptions, 'method' | 'body'>) =>
      request<T>(path, { ...options, method: 'DELETE' }),
  };
}
