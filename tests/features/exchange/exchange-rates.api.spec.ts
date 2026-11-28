import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiRequest } from '../../../app/features/auth/services/api-client'
import { getExchangeRate } from '../../../app/features/exchange-rates/services/exchange-rates.api'

vi.mock('../../../app/features/auth/services/api-client', () => ({
  apiRequest: vi.fn(),
}))

const apiRequestMock = vi.mocked(apiRequest)

beforeEach(() => {
  apiRequestMock.mockReset()
})

describe('exchange rates api', () => {
  it('requests the exchange rate using the backend query names', async () => {
    apiRequestMock.mockResolvedValue({
      monedaOrigen: 'USD',
      monedaDestino: 'PEN',
      compra: 3.738,
      venta: 3.765,
      fuente: 'SUNAT',
      fechaEfectiva: '2026-11-27T00:00:00.000Z',
      consultadoEn: '2026-11-27T15:00:00.000Z',
    })

    await getExchangeRate({ fromCurrency: 'USD', toCurrency: 'PEN' })

    expect(apiRequestMock).toHaveBeenCalledWith(
      '/v1/exchange-rates?monedaOrigen=USD&monedaDestino=PEN',
    )
  })
})
