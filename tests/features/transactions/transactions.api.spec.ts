import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiRequest } from '../../../app/features/auth/services/api-client'
import {
  createTransaction,
  getTransactionHistory,
} from '../../../app/features/transactions/services/transactions.api'

vi.mock('../../../app/features/auth/services/api-client', () => ({
  apiRequest: vi.fn(),
}))

vi.mock('../../../app/features/auth/services/session.service', () => ({
  getStoredSession: vi.fn(() => ({
    accessToken: 'access-token',
    refreshToken: 'refresh-token',
    user: { id: 'admin-id', name: 'Admin', email: 'admin@test.com', role: 'admin' },
  })),
}))

const apiRequestMock = vi.mocked(apiRequest)

beforeEach(() => {
  apiRequestMock.mockReset()
})

describe('transactions api', () => {
  it('creates a transaction with the backend field names', async () => {
    apiRequestMock.mockResolvedValue({
      id: 'transaction-id',
      monedaOrigen: 'USD',
      monedaDestino: 'PEN',
      monto: 100,
      montoCambiado: 373.8,
      tipoCambio: 3.738,
      fecha: '2026-11-27T15:00:00.000Z',
    })

    await createTransaction({ monedaOrigen: 'USD', monedaDestino: 'PEN', monto: 100 })

    expect(apiRequestMock).toHaveBeenCalledWith('/v1/transactions', {
      method: 'POST',
      body: { monedaOrigen: 'USD', monedaDestino: 'PEN', monto: 100 },
    })
  })

  it('sends date, pagination, and admin user filters to history', async () => {
    apiRequestMock.mockResolvedValue({
      data: [],
      meta: { page: 1, pageSize: 12, total: 0, totalPages: 0 },
    })

    await getTransactionHistory({
      startDate: '2026-11-01',
      endDate: '2026-11-30',
      page: 1,
      pageSize: 12,
      userId: 'user-id',
    })

    expect(apiRequestMock).toHaveBeenCalledWith(
      '/v1/transactions/history?startDate=2026-11-01&endDate=2026-11-30&page=1&pageSize=12&userId=user-id',
    )
  })

  it('requests the complete history when an admin does not filter by user', async () => {
    apiRequestMock.mockResolvedValue({
      data: [],
      meta: { page: 1, pageSize: 12, total: 0, totalPages: 0 },
    })

    await getTransactionHistory({
      startDate: '2026-11-01',
      endDate: '2026-11-30',
      page: 1,
      pageSize: 12,
    })

    expect(apiRequestMock).toHaveBeenCalledWith(
      '/v1/transactions/history?startDate=2026-11-01&endDate=2026-11-30&page=1&pageSize=12',
    )
  })
})
