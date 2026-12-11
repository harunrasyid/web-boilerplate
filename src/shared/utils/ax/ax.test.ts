import { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import ax, {
  NETWORK_ERROR_MESSAGE,
  getAxiosErrorMessage,
  resetUnauthorizedRedirectState,
  resolveApiBaseUrl,
  resolveApiPrefix,
} from './index'

describe('resolveApiBaseUrl', () => {
  it('throws on undefined', () => {
    expect(() => resolveApiBaseUrl(undefined)).toThrow(
      'VITE_API_BASE_URL must be defined'
    )
  })

  it('throws on empty string', () => {
    expect(() => resolveApiBaseUrl('')).toThrow('non-empty string')
  })

  it('throws on whitespace-only string', () => {
    expect(() => resolveApiBaseUrl('   ')).toThrow('non-empty string')
  })

  it('returns trimmed URL', () => {
    expect(resolveApiBaseUrl('  http://localhost:8080  ')).toBe(
      'http://localhost:8080'
    )
  })
})

describe('resolveApiPrefix', () => {
  it('defaults when missing', () => {
    expect(resolveApiPrefix(undefined)).toBe('/api/v1')
  })

  it('defaults when empty', () => {
    expect(resolveApiPrefix('')).toBe('/api/v1')
  })

  it('returns trimmed prefix', () => {
    expect(resolveApiPrefix('  /api/v2  ')).toBe('/api/v2')
  })
})

describe('ax instance', () => {
  it('has default timeout of 15000ms', () => {
    expect(ax.defaults.timeout).toBe(15_000)
  })

  it('sends credentials', () => {
    expect(ax.defaults.withCredentials).toBe(true)
  })

  it('combines base URL and prefix from test env', () => {
    expect(ax.defaults.baseURL).toBe('http://localhost:8080/api/v1')
  })
})

describe('response interceptor', () => {
  let originalAdapter: typeof ax.defaults.adapter

  beforeEach(() => {
    originalAdapter = ax.defaults.adapter
    resetUnauthorizedRedirectState()
  })

  afterEach(() => {
    ax.defaults.adapter = originalAdapter
    resetUnauthorizedRedirectState()
  })

  it('throws when envelope success is false', async () => {
    ax.defaults.adapter = () =>
      Promise.resolve({
        data: { success: false, message: 'validation failed' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {} as InternalAxiosRequestConfig,
      })

    await expect(ax.get('/things')).rejects.toThrow('validation failed')
  })

  it('returns data when envelope is successful', async () => {
    ax.defaults.adapter = () =>
      Promise.resolve({
        data: { success: true, data: { id: 1 } },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {} as InternalAxiosRequestConfig,
      })

    const response = await ax.get('/things')
    expect(response.data).toEqual({ success: true, data: { id: 1 } })
  })
})

describe('getAxiosErrorMessage', () => {
  it('returns network message when there is no response', () => {
    const error = new AxiosError('Network Error')
    expect(getAxiosErrorMessage(error)).toBe(NETWORK_ERROR_MESSAGE)
  })

  it('prefers API error.message from the response body', () => {
    const error = new AxiosError(
      'Bad Request',
      'ERR_BAD_REQUEST',
      undefined,
      null,
      {
        data: { error: { message: 'not allowed' } },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {} as InternalAxiosRequestConfig,
      }
    )
    expect(getAxiosErrorMessage(error)).toBe('not allowed')
  })
})
