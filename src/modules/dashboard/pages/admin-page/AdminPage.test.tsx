import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import type { ReactElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import AdminPage from './AdminPage'
import { ADVICE_QUERY_KEY } from './hooks/useAdvice'
import { fetchAdvice } from './services/api'
import type { AdviceResponse } from './types/advice'

vi.mock('./services/api', () => ({
  fetchAdvice: vi.fn(),
}))

const mockedFetchAdvice = vi.mocked(fetchAdvice)

function renderWithQueryClient(ui: ReactElement, queryClient: QueryClient) {
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  )
}

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  })
}

describe('AdminPage', () => {
  beforeEach(() => {
    mockedFetchAdvice.mockReset()
  })

  it('shows loading on first fetch then the advice', async () => {
    mockedFetchAdvice.mockResolvedValue({
      slip: { id: 42, advice: 'Be kind' },
    })

    renderWithQueryClient(<AdminPage />, createQueryClient())

    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(await screen.findByText('"Be kind"')).toBeInTheDocument()
    expect(screen.getByText('Advice Number 42')).toBeInTheDocument()
  })

  it('keeps showing cached advice while a refetch is in flight', async () => {
    mockedFetchAdvice.mockResolvedValueOnce({
      slip: { id: 1, advice: 'First' },
    })

    let resolveRefetch: (value: AdviceResponse) => void
    const refetchPromise = new Promise<AdviceResponse>((resolve) => {
      resolveRefetch = resolve
    })
    mockedFetchAdvice.mockImplementationOnce(() => refetchPromise)

    const queryClient = createQueryClient()
    renderWithQueryClient(<AdminPage />, queryClient)

    expect(await screen.findByText('"First"')).toBeInTheDocument()

    const refetch = queryClient.refetchQueries({ queryKey: ADVICE_QUERY_KEY })

    expect(screen.getByText('"First"')).toBeInTheDocument()
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument()

    resolveRefetch!({ slip: { id: 2, advice: 'Second' } })
    await refetch

    await waitFor(() => {
      expect(screen.getByText('"Second"')).toBeInTheDocument()
    })
  })

  it('shows an error when the payload is missing slip', async () => {
    mockedFetchAdvice.mockResolvedValue({} as AdviceResponse)

    renderWithQueryClient(<AdminPage />, createQueryClient())

    expect(await screen.findByText('Failed to load advice')).toBeInTheDocument()
  })

  it('keeps showing cached advice when a refetch fails', async () => {
    mockedFetchAdvice.mockResolvedValueOnce({
      slip: { id: 1, advice: 'First' },
    })
    mockedFetchAdvice.mockRejectedValueOnce(new Error('network'))

    const queryClient = createQueryClient()
    renderWithQueryClient(<AdminPage />, queryClient)

    expect(await screen.findByText('"First"')).toBeInTheDocument()

    await queryClient
      .refetchQueries({ queryKey: ADVICE_QUERY_KEY })
      .catch(() => undefined)

    expect(screen.getByText('"First"')).toBeInTheDocument()
    expect(screen.queryByText('Failed to load advice')).not.toBeInTheDocument()
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument()
  })
})
