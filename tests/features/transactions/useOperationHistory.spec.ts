import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getStoredSession } from '../../../app/features/auth/services/session.service'
import { useOperationHistory } from '../../../app/features/transactions/composables/useOperationHistory'
import { getTransactionHistory } from '../../../app/features/transactions/services/transactions.api'

vi.mock('../../../app/features/transactions/services/transactions.api', async () => {
  const actual = await vi.importActual<
    typeof import('../../../app/features/transactions/services/transactions.api')
  >('../../../app/features/transactions/services/transactions.api')

  return {
    ...actual,
    getTransactionHistory: vi.fn(),
  }
})

vi.mock('../../../app/features/auth/services/session.service', () => ({
  getStoredSession: vi.fn(() => ({
    accessToken: 'access-token',
    refreshToken: 'refresh-token',
    user: { id: 'admin-id', name: 'Admin', email: 'admin@test.com', role: 'admin' },
  })),
}))

const getTransactionHistoryMock = vi.mocked(getTransactionHistory)
const getStoredSessionMock = vi.mocked(getStoredSession)

function createTransactions() {
  return Array.from({ length: 24 }, (_, index) => ({
    id: `transaction-${index + 1}`,
    monedaOrigen: 'USD' as const,
    monedaDestino: 'PEN' as const,
    monto: 100 + index,
    montoCambiado: 373.8 + index,
    tipoCambio: 3.738,
    fecha: `2026-11-${String(Math.min(index + 1, 24)).padStart(2, '0')}T15:00:00.000Z`,
  }))
}

beforeEach(() => {
  getStoredSessionMock.mockReturnValue({
    accessToken: 'access-token',
    refreshToken: 'refresh-token',
    user: { id: 'admin-id', name: 'Admin', email: 'admin@test.com', role: 'admin' },
  })
  getTransactionHistoryMock.mockImplementation(async ({ page }) => {
    const transactions = createTransactions()

    return {
      data: transactions.slice((page - 1) * 12, page * 12),
      meta: { page, pageSize: 12, total: 24, totalPages: 2 },
    }
  })
})

describe('useOperationHistory', () => {
  it('loads the first API page with twelve operations', async () => {
    const history = useOperationHistory()

    await history.loadHistory()

    expect(history.paginatedOperations.value).toHaveLength(12)
    expect(history.filteredOperations.value).toHaveLength(12)
    expect(history.rangeStart.value).toBe(1)
    expect(history.rangeEnd.value).toBe(12)
    expect(history.totalPages.value).toBe(2)
    expect(getTransactionHistoryMock).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1, pageSize: 12 }),
    )
  })

  it('resets to the first page when date filters are applied', async () => {
    const history = useOperationHistory()
    history.currentPage.value = 2

    await history.applyFilters()

    expect(history.currentPage.value).toBe(1)
    expect(getTransactionHistoryMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 1, pageSize: 12 }),
    )
  })

  it('requests the complete admin history without a user filter', async () => {
    const history = useOperationHistory()

    await history.loadHistory()

    expect(getTransactionHistoryMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 1, pageSize: 12 }),
    )
  })

  it('loads the requested page within the available range', async () => {
    const history = useOperationHistory()

    await history.loadHistory()
    await history.goToPage(2)

    expect(history.currentPage.value).toBe(2)
    expect(getTransactionHistoryMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2, pageSize: 12 }),
    )
  })
})
