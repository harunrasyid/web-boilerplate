import { AxiosError, create, isCancel } from 'axios'

import { ROUTES } from '@/shared/constants/routes'

const MISSING_BASE_URL_MESSAGE =
  'VITE_API_BASE_URL must be defined in your .env file (see .env.example)'

const EMPTY_BASE_URL_MESSAGE =
  'VITE_API_BASE_URL must be a non-empty string (see .env.example)'

const DEFAULT_API_PREFIX = '/api/v1'

export const DEFAULT_ERROR_MESSAGE = 'Request failed. Please try again.'

/** Shown when the request never reached the server. */
export const NETWORK_ERROR_MESSAGE =
  'Unable to reach the server. Check your connection and try again.'

/**
 * Resolves and validates VITE_API_BASE_URL. Throws if missing or empty.
 */
export function resolveApiBaseUrl(value: unknown): string {
  if (typeof value !== 'string') {
    throw new Error(MISSING_BASE_URL_MESSAGE)
  }

  const trimmed = value.trim()
  if (!trimmed) {
    throw new Error(EMPTY_BASE_URL_MESSAGE)
  }

  return trimmed
}

/**
 * Resolves VITE_API_PREFIX. Empty/missing falls back to `/api/v1`.
 */
export function resolveApiPrefix(value: unknown): string {
  if (typeof value !== 'string') {
    return DEFAULT_API_PREFIX
  }

  const trimmed = value.trim()
  return trimmed || DEFAULT_API_PREFIX
}

export function getErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : DEFAULT_ERROR_MESSAGE
}

function resolveErrorMessage(data: unknown): string {
  const payload = data as
    | { message?: string; error?: { error_key?: string; message?: string } }
    | undefined
  return payload?.error?.message || payload?.message || DEFAULT_ERROR_MESSAGE
}

/** Message for a failed Axios call. No response means the server was never reached. */
export function getAxiosErrorMessage(error: AxiosError): string {
  if (error.response == null) return NETWORK_ERROR_MESSAGE
  return resolveErrorMessage(error.response.data)
}

let isRedirectingForUnauthorized = false

/** Exposed for tests so parallel-401 coverage can reset the single-flight flag. */
export function resetUnauthorizedRedirectState(): void {
  isRedirectingForUnauthorized = false
}

function redirectUnauthorized(): void {
  if (isRedirectingForUnauthorized) return
  isRedirectingForUnauthorized = true
  window.location.href = ROUTES.auth.login
}

export const API_BASE_URL = resolveApiBaseUrl(import.meta.env.VITE_API_BASE_URL)
export const API_PREFIX = resolveApiPrefix(import.meta.env.VITE_API_PREFIX)

const DEFAULT_REQUEST_TIMEOUT_MS = 15_000

/**
 * Cookie-session Axios client for the application API.
 * Do not override baseURL to third-party origins — use fetch or a separate client.
 */
const ax = create({
  baseURL: `${API_BASE_URL}${API_PREFIX}`,
  timeout: DEFAULT_REQUEST_TIMEOUT_MS,
  withCredentials: true,
})

ax.interceptors.response.use(
  (response) => {
    const payload = response.data as
      { success?: boolean; message?: string } | undefined
    if (payload && typeof payload === 'object' && payload.success === false) {
      throw new Error(resolveErrorMessage(payload))
    }
    return response
  },
  (error: unknown) => {
    if (isCancel(error)) throw error
    if (error instanceof AxiosError && error.response?.status === 401) {
      redirectUnauthorized()
      return new Promise(() => {})
    }
    if (error instanceof AxiosError) {
      throw new Error(getAxiosErrorMessage(error), { cause: error })
    }
    throw error
  }
)

export default ax
